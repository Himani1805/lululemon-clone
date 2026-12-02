import { Box, Button, Flex, Heading, Image, Text } from '@chakra-ui/react'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useShop } from '../context/ShopContext'

export default function CartPage() {
  const { cart, cartTotal, removeFromCart, updateQty } = useShop()
  const [placed, setPlaced] = useState(false)

  if (placed) {
    return (
      <Box maxW="700px" mx="auto" px={4} py={20} textAlign="center">
        <Heading>Order placed 🎉</Heading>
        <Text mt={3} color="gray.600">Your demo order is confirmed. A confirmation email would go here.</Text>
        <Link to="/shop"><Button mt={6} bg="black" color="white">Continue shopping</Button></Link>
      </Box>
    )
  }

  if (cart.length === 0) {
    return (
      <Box maxW="700px" mx="auto" px={4} py={20} textAlign="center">
        <Heading>Your bag is empty</Heading>
        <Text mt={3} color="gray.600">Add something you love.</Text>
        <Link to="/shop"><Button mt={6} bg="black" color="white">Browse shop</Button></Link>
      </Box>
    )
  }

  return (
    <Box maxW="900px" mx="auto" px={{ base: 4, md: 6 }} py={{ base: 6, md: 10 }}>
      <Heading fontSize={{ base: '2xl', md: '3xl' }}>Your bag ({cart.reduce((s, i) => s + i.qty, 0)})</Heading>

      <Flex direction="column" gap={4} mt={8}>
        {cart.map((item) => (
          <Flex key={item.key} direction={{ base: 'column', sm: 'row' }} gap={4} border="1px solid" borderColor="gray.200" borderRadius="12px" p={4} bg="white" align={{ base: 'flex-start', sm: 'center' }}>
            <Image src={item.src} alt={item.name} w={{ base: '100%', sm: '90px' }} h={{ base: '180px', sm: '90px' }} objectFit="cover" borderRadius="8px" />
            <Box flex="1" w="100%">
              <Text fontWeight="600" fontSize={{ base: 'sm', md: 'md' }}>{item.name}</Text>
              <Text fontSize="sm" color="gray.600">Size {item.size} · {item.priceLabel}</Text>
              <Flex gap={2} mt={2} align="center" flexWrap="wrap">
                <Button size="xs" variant="outline" onClick={() => updateQty(item.key, item.qty - 1)}>−</Button>
                <Text fontWeight="bold">{item.qty}</Text>
                <Button size="xs" variant="outline" onClick={() => updateQty(item.key, item.qty + 1)}>+</Button>
                <Button size="xs" variant="ghost" colorScheme="red" ml={2} onClick={() => removeFromCart(item.key)}>Remove</Button>
              </Flex>
            </Box>
            <Text fontWeight="bold" fontSize={{ base: 'md', sm: 'lg' }} alignSelf={{ base: 'flex-start', sm: 'center' }}>${item.price * item.qty}</Text>
          </Flex>
        ))}
      </Flex>

      <Flex direction={{ base: 'column', sm: 'row' }} gap={4} justify="space-between" mt={8} align={{ base: 'stretch', sm: 'center' }}>
        <Box>
          <Text fontSize="lg" fontWeight="bold">Total: ${cartTotal}</Text>
          <Text fontSize="xs" color="gray.500">Shipping & taxes calculated at checkout</Text>
        </Box>
        <Button size="lg" bg="black" color="white" _hover={{ bg: 'gray.800' }} onClick={() => setPlaced(true)}>Checkout</Button>
      </Flex>

      <Link to="/shop"><Button mt={6} variant="ghost">← Continue shopping</Button></Link>
    </Box>
  )
}
