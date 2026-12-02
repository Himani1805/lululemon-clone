import { Box, Button, Flex, Heading, Input, Text } from '@chakra-ui/react'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useShop } from '../context/ShopContext'

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useShop()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', address: '', city: '', zip: '', card: '' })

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.address || !form.card) return
    clearCart()
    navigate('/shop')
  }

  if (cart.length === 0) {
    return (
      <Box maxW="700px" mx="auto" px={4} py={20} textAlign="center">
        <Text fontSize="56px">👜</Text>
        <Heading mt={3}>Your bag is empty</Heading>
        <Text mt={3} color="gray.600">Add something you love.</Text>
        <Button mt={6} bg="black" color="white" borderRadius="full" px={8} onClick={() => navigate('/shop')}>Browse shop</Button>
      </Box>
    )
  }

  return (
    <Box bg="#FFFFFF">
      <Box maxW="1400px" mx="auto" px={{ base: 4, md: 8, lg: 12 }} py={{ base: 8, md: 10 }}>
        <Heading fontSize={{ base: '26px', md: '34px' }} fontWeight="800" lineHeight="1.25">Checkout</Heading>
        <Text mt={2} fontSize="sm" color="gray.600">Fill your details to complete your order.</Text>

        <Flex direction={{ base: 'column', lg: 'row' }} gap={8} mt={8} align="flex-start">
          <Box as="form" onSubmit={submit} flex="1" w="100%" border="1px solid" borderColor="gray.200" borderRadius="16px" p={{ base: 4, md: 6 }} bg="white">
            <Flex direction="column" gap={4}>
              <Box>
                <Text fontSize="sm" fontWeight="700" mb={1}>Full name</Text>
                <Input value={form.name} onChange={set('name')} placeholder="Himani Sharma" required />
              </Box>
              <Box>
                <Text fontSize="sm" fontWeight="700" mb={1}>Email</Text>
                <Input type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" required />
              </Box>
              <Box>
                <Text fontSize="sm" fontWeight="700" mb={1}>Address</Text>
                <Input value={form.address} onChange={set('address')} placeholder="Street, area" required />
              </Box>
              <Flex gap={3}>
                <Box flex="1">
                  <Text fontSize="sm" fontWeight="700" mb={1}>City</Text>
                  <Input value={form.city} onChange={set('city')} placeholder="City" />
                </Box>
                <Box w="120px">
                  <Text fontSize="sm" fontWeight="700" mb={1}>ZIP</Text>
                  <Input value={form.zip} onChange={set('zip')} placeholder="110001" />
                </Box>
              </Flex>
              <Box>
                <Text fontSize="sm" fontWeight="700" mb={1}>Card number</Text>
                <Input value={form.card} onChange={set('card')} placeholder="4242 4242 4242 4242" required />
              </Box>
              <Button type="submit" size="lg" h="52px" bg="black" color="white" borderRadius="full" mt={2}>Place order · ${cartTotal}</Button>
            </Flex>
          </Box>

          <Box w={{ base: '100%', lg: '360px' }} border="1px solid" borderColor="gray.200" borderRadius="16px" p={5} bg="#F7F5F2">
            <Text fontWeight="800" fontSize="lg">Order summary</Text>
            <Flex direction="column" gap={3} mt={4}>
              {cart.map((i) => (
                <Flex key={i.key} justify="space-between" gap={3} fontSize="sm">
                  <Text color="gray.700">{i.name} · {i.size} × {i.qty}</Text>
                  <Text fontWeight="700">${i.price * i.qty}</Text>
                </Flex>
              ))}
            </Flex>
            <Flex justify="space-between" mt={5} pt={4} borderTop="1px solid" borderColor="gray.200">
              <Text fontWeight="800">Total</Text>
              <Text fontWeight="800">${cartTotal}</Text>
            </Flex>
          </Box>
        </Flex>
      </Box>
    </Box>
  )
}
