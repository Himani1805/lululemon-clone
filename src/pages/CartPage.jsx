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
    <Box maxW="900px" mx="auto" px={4} py={10}>
      <Heading>Your bag ({cart.reduce((s, i) => s + i.qty, 0)})</Heading>
      <Flex direction="column" gap={4} mt={8}>
        {cart.map((item) => (
          <Flex key={item.key} gap={4} border="1px solid" borderColor="gray.200" borderRadius="12px" p={4} bg="white" align="center">
            <Image src={item.src} alt={item.name} w="90px" h="90px" objectFit="cover" borderRadius="8px" />
            <Box flex="1">
              <Text fontWeight="600">{item.name}</Text>
              <Text fontSize="sm" color="gray.600">Size {item.size} · {item.priceLabel}</Text>
              <Flex gap={2} mt={2} align="center">
                <Button size="xs" variant="outline" onClick={() => updateQty(item.key, item.qty - 1)}>−</Button>
                <Text fontWeight="bold">{item.qty}</Text>
                <Button size="xs" variant="outline" onClick={() => updateQty(item.key, item.qty + 1)}>+</Button>
                <Button size="xs" variant="ghost" colorScheme="red" ml={3} onClick={() => removeFromCart(item.key)}>Remove</Button>
              </Flex>
            </Box>
            <Text fontWeight="bold">${item.price * item.qty}</Text>
          </Flex>
        ))}
      </Flex>
      <Flex justify="space-between" mt={8} align="center">
        <Text fontSize="lg" fontWeight="bold">Total: ${cartTotal}</Text>
        <Button size="lg" bg="black" color="white" onClick={() => setPlaced(true)}>Checkout</Button>
      </Flex>
    </Box>
  )
}
