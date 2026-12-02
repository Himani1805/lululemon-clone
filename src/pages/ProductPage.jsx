import { Box, Button, Flex, Heading, Image, Text, Badge, SimpleGrid } from '@chakra-ui/react'
import React, { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getProduct, PRODUCTS } from '../data/products'
import { useShop } from '../context/ShopContext'

const SIZES = ['XS', 'S', 'M', 'L', 'XL']

export default function ProductPage() {
  const { id } = useParams()
  const product = getProduct(id)
  const navigate = useNavigate()
  const { addToCart, toggleWishlist, isWishlist } = useShop()
  const [size, setSize] = useState('M')
  const [qty, setQty] = useState(1)

  const related = useMemo(() => {
    if (!product) return []
    return PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)
  }, [product])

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
    <Box maxW="1400px" mx="auto" px={{ base: 4, md: 6 }} py={{ base: 6, md: 10 }}>
      <Link to="/shop" fontSize="sm" color="gray.600">← Back to shop</Link>

      <Flex direction={{ base: 'column', md: 'row' }} gap={{ base: 6, md: 10 }} mt={6}>
        <Box flex="1">
          <Box borderRadius="14px" overflow="hidden" border="1px solid" borderColor="gray.200" bg="#F7F5F2">
            <Image src={product.src} alt={product.name} w="100%" aspectRatio="3/4" objectFit="cover" />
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
              <Button key={s} size="md" minW="52px" variant={size === s ? 'solid' : 'outline'} colorScheme="black" onClick={() => setSize(s)}>{s}</Button>
            ))}
          </Flex>

          <Text mt={6} fontWeight="bold" fontSize="sm">QTY</Text>
          <Flex gap={2} mt={2} align="center">
            <Button size="sm" variant="outline" onClick={() => setQty((qv) => Math.max(1, qv - 1))}>−</Button>
            <Text minW="28px" textAlign="center" fontWeight="bold">{qty}</Text>
            <Button size="sm" variant="outline" onClick={() => setQty((qv) => qv + 1)}>+</Button>
          </Flex>

          <Flex direction={{ base: 'column', sm: 'row' }} gap={3} mt={8}>
            <Button flex="1" size="lg" bg="black" color="white" _hover={{ bg: 'gray.800' }} onClick={() => { addToCart(product, qty, size); navigate('/cart') }}>
              Add to bag — {product.priceLabel}
            </Button>
            <Button size="lg" w={{ base: '100%', sm: 'auto' }} variant="outline" colorScheme={wished ? 'red' : 'black'} onClick={() => toggleWishlist(product)}>
              {wished ? '♥ Saved' : '♡ Wishlist'}
            </Button>
          </Flex>
          <Text mt={4} fontSize="xs" color="gray.500">90-day sweat test · Free returns within 30 days</Text>
        </Box>
      </Flex>

      {related.length > 0 && (
        <Box mt={{ base: 10, md: 16 }}>
          <Heading fontSize={{ base: 'xl', md: '2xl' }}>You may also like</Heading>
          <SimpleGrid columns={{ base: 2, md: 4 }} spacing={{ base: 3, md: 5 }} mt={5}>
            {related.map((p) => (
              <Link key={p.id} to={`/product/${p.id}`}>
                <Box border="1px solid" borderColor="gray.200" borderRadius="12px" overflow="hidden" bg="white">
                  <Box bg="#F7F5F2"><Image src={p.src} alt={p.name} w="100%" aspectRatio="3/4" objectFit="cover" /></Box>
                  <Box p={3}><Text fontSize="sm" fontWeight="600" noOfLines={2} minH="36px">{p.name}</Text><Text fontSize="sm" mt={1}>{p.priceLabel}</Text></Box>
                </Box>
              </Link>
            ))}
          </SimpleGrid>
        </Box>
      )}
    </Box>
  )
}
