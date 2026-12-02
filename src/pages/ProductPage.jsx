import { Box, Button, Flex, Heading, Image, Text, Badge } from '@chakra-ui/react'
import React, { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getProduct } from '../data/products'
import { useShop } from '../context/ShopContext'

const SIZES = ['XS', 'S', 'M', 'L', 'XL']

export default function ProductPage() {
  const { id } = useParams()
  const product = getProduct(id)
  const navigate = useNavigate()
  const { addToCart, toggleWishlist, isWishlist } = useShop()
  const [size, setSize] = useState('M')
  const [qty, setQty] = useState(1)

  if (!product) {
    return (
      <Box maxW="900px" mx="auto" px={4} py={16} textAlign="center">
        <Heading mb={3}>Product not found</Heading>
        <Text mb={6}>This product could not be loaded.</Text>
        <Link to="/shop"><Button colorScheme="black">Back to shop</Button></Link>
      </Box>
    )
  }

  const wished = isWishlist(product.id)

  return (
    <Box maxW="1100px" mx="auto" px={4} py={10}>
      <Link to="/shop" fontSize="sm" color="gray.600">← Back to shop</Link>
      <Flex direction={{ base: 'column', md: 'row' }} gap={10} mt={6}>
        <Box flex="1">
          <Box borderRadius="12px" overflow="hidden" border="1px solid" borderColor="gray.200" bg="white">
            <Image src={product.src} alt={product.name} w="100%" h="auto" objectFit="cover" />
          </Box>
          <Badge mt={3} colorScheme="green">{product.category}</Badge>
        </Box>
        <Box flex="1">
          <Heading fontSize={{ base: '2xl', md: '4xl' }} lineHeight="1.15">{product.name}</Heading>
          <Text mt={3} fontSize="xl" fontWeight="bold">{product.priceLabel}</Text>
          <Text mt={1} color="gray.500" fontSize="sm">★ {product.rating} · Free shipping over $75</Text>
          <Text mt={5} color="gray.700">{product.description}</Text>

          <Text mt={7} fontWeight="bold" fontSize="sm">SIZE</Text>
          <Flex gap={2} mt={2} flexWrap="wrap">
            {SIZES.map((s) => (
              <Button key={s} size="sm" variant={size === s ? 'solid' : 'outline'} colorScheme="black" onClick={() => setSize(s)}>{s}</Button>
            ))}
          </Flex>

          <Text mt={6} fontWeight="bold" fontSize="sm">QTY</Text>
          <Flex gap={2} mt={2} align="center">
            <Button size="sm" variant="outline" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</Button>
            <Text minW="24px" textAlign="center" fontWeight="bold">{qty}</Text>
            <Button size="sm" variant="outline" onClick={() => setQty((q) => q + 1)}>+</Button>
          </Flex>

          <Flex direction={{ base: 'column', sm: 'row' }} gap={3} mt={8}>
            <Button flex="1" size="lg" bg="black" color="white" _hover={{ bg: 'gray.800' }} onClick={() => { addToCart(product, qty, size); navigate('/cart') }}>
              Add to bag — {product.priceLabel}
            </Button>
            <Button size="lg" variant="outline" colorScheme={wished ? 'red' : 'black'} onClick={() => toggleWishlist(product)}>
              {wished ? '♥ Saved' : '♡ Wishlist'}
            </Button>
          </Flex>
          <Text mt={4} fontSize="xs" color="gray.500">90-day sweat test · Free returns within 30 days</Text>
        </Box>
      </Flex>
    </Box>
  )
}
