import { Box, Button, Flex, Heading, Image, Text } from '@chakra-ui/react'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useShop } from '../context/ShopContext'

const FREE_SHIP = 75

export default function CartPage() {
  const { cart, cartTotal, removeFromCart, updateQty } = useShop()
  const [placed, setPlaced] = useState(false)

  const remaining = FREE_SHIP - cartTotal
  const pct = Math.min(100, (cartTotal / FREE_SHIP) * 100)

  if (placed) {
    return (
      <Box maxW="700px" mx="auto" px={4} py={20} textAlign="center">
        <Text fontSize="56px">🎉</Text>
        <Heading mt={3}>Demo checkout complete</Heading>
        <Text mt={3} color="gray.600">This is a demo — no order was created, nothing was charged and no details were collected.</Text>
        <Link to="/shop"><Button mt={6} bg="black" color="white" borderRadius="full" px={8}>Continue shopping</Button></Link>
      </Box>
    )
  }

  if (cart.length === 0) {
    return (
      <Box maxW="700px" mx="auto" px={4} py={20} textAlign="center">
        <Text fontSize="56px">👜</Text>
        <Heading mt={3}>Your bag is empty</Heading>
        <Text mt={3} color="gray.600">Add something you love.</Text>
        <Link to="/shop"><Button mt={6} bg="black" color="white" borderRadius="full" px={8}>Browse shop</Button></Link>
      </Box>
    )
  }

  return (
    <Box maxW="1000px" mx="auto" px={{ base: 4, md: 6 }} py={{ base: 8, md: 10 }}>
      <Heading fontSize={{ base: '26px', md: '34px' }} fontWeight="800" lineHeight="1.25">Your bag ({cart.reduce((s, i) => s + i.qty, 0)})</Heading>

      <Box mt={6} p={4} border="1px solid" borderColor="gray.200" borderRadius="14px" bg="#F7F5F2">
        <Text fontSize="sm" fontWeight="700">{remaining > 0 ? `Add $${remaining} more for free shipping` : 'You unlocked free shipping 🚚'}</Text>
        <Box mt={3} h="8px" bg="gray.200" borderRadius="full" overflow="hidden">
          <Box h="100%" w={`${pct}%`} bg="black" borderRadius="full" transition="width 0.4s" />
        </Box>
      </Box>

      <Flex direction="column" gap={4} mt={8}>
        {cart.map((item) => (
          <Flex key={item.key} direction={{ base: 'column', sm: 'row' }} gap={4} border="1px solid" borderColor="gray.200" borderRadius="16px" p={4} bg="white" align={{ base: 'flex-start', sm: 'center' }}>
            <Image src={item.src} alt={item.name} w={{ base: '100%', sm: '96px' }} h={{ base: '200px', sm: '96px' }} objectFit="cover" borderRadius="12px" />
            <Box flex="1" w="100%">
              <Text fontWeight="700" lineHeight="1.4">{item.name}</Text>
              <Text fontSize="sm" color="gray.600">Size {item.size} · {item.priceLabel}</Text>
              <Flex gap={2} mt={3} align="center" flexWrap="wrap">
                <Button size="sm" h="36px" w="36px" borderRadius="full" variant="outline" onClick={() => updateQty(item.key, item.qty - 1)}>−</Button>
                <Text fontWeight="800" minW="24px" textAlign="center">{item.qty}</Text>
                <Button size="sm" h="36px" w="36px" borderRadius="full" variant="outline" onClick={() => updateQty(item.key, item.qty + 1)}>+</Button>
                <Button size="sm" variant="ghost" colorScheme="red" ml={2} onClick={() => removeFromCart(item.key)}>Remove</Button>
              </Flex>
            </Box>
            <Text fontWeight="800" fontSize="lg" alignSelf={{ base: 'flex-start', sm: 'center' }}>${item.price * item.qty}</Text>
          </Flex>
        ))}
      </Flex>

      <Flex direction={{ base: 'column', sm: 'row' }} gap={4} justify="space-between" mt={8} align={{ base: 'stretch', sm: 'center' }} p={5} border="1px solid" borderColor="gray.200" borderRadius="16px">
        <Box>
          <Text fontSize="lg" fontWeight="800">Subtotal ${cartTotal}</Text>
          <Text fontSize="xs" color="gray.500">Demo store — no payment is taken and no card details are ever requested.</Text>
        </Box>
        <Button size="lg" h="52px" px={10} bg="black" color="white" borderRadius="full" onClick={() => setPlaced(true)}>Try demo checkout</Button>
      </Flex>

      <Link to="/shop"><Button mt={6} variant="ghost">← Continue shopping</Button></Link>
    </Box>
  )
}
