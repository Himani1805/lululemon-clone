import { Box, Button, Flex, Heading, Image, Text, Badge, SimpleGrid } from '@chakra-ui/react'
import React, { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getProduct, PRODUCTS } from '../data/products'
import { useShop } from '../context/ShopContext'
import ProductCard from '../components/ProductCard'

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
      <Flex gap={2} align="center" fontSize="sm" color="gray.600" flexWrap="wrap">
        <Link to="/">Home</Link> <Text>/</Text> <Link to="/shop">Shop</Link> <Text>/</Text> <Text color="black" fontWeight="700" noOfLines={1}>{product.name}</Text>
      </Flex>

      <Flex direction={{ base: 'column', lg: 'row' }} gap={{ base: 6, lg: 10 }} mt={6} align="flex-start">
        <Box flex="1.2" w="100%">
          <Box borderRadius="18px" overflow="hidden" border="1px solid" borderColor="gray.200" bg="#F7F5F2">
            <Image src={product.src} alt={product.name} w="100%" aspectRatio="3/4" objectFit="cover" />
          </Box>
          <Badge mt={4} colorScheme="green">{product.category}</Badge>
          <Text mt={2} fontSize="xs" color="gray.500">Product code {product.id.toUpperCase()} · Ships in 1–2 days</Text>
        </Box>

        <Box flex="1" w="100%" position={{ base: 'static', lg: 'sticky' }} top="92px">
          <Heading fontSize={{ base: '26px', md: '38px' }} lineHeight="1.25">{product.name}</Heading>
          <Text mt={3} fontSize="22px" fontWeight="800">{product.priceLabel}</Text>
          <Text mt={1} color="gray.500" fontSize="sm">★ {product.rating} · Free shipping over $75 · 90-day sweat test</Text>
          <Text mt={5} color="gray.700" lineHeight="1.7">{product.description}</Text>

          <Text mt={8} fontWeight="800" fontSize="sm" letterSpacing="0.06em">SIZE — {size}</Text>
          <Flex gap={2} mt={3} flexWrap="wrap">
            {SIZES.map((s) => (
              <Button key={s} size="md" minW="56px" h="46px" borderRadius="full" variant={size === s ? 'solid' : 'outline'} colorScheme="black" onClick={() => setSize(s)}>{s}</Button>
            ))}
          </Flex>
          <Text mt={2} fontSize="xs" color="gray.500"><u>Size guide</u> · True to size for most</Text>

          <Text mt={6} fontWeight="800" fontSize="sm" letterSpacing="0.06em">QTY</Text>
          <Flex gap={2} mt={3} align="center">
            <Button size="md" h="44px" w="44px" borderRadius="full" variant="outline" onClick={() => setQty((qv) => Math.max(1, qv - 1))}>−</Button>
            <Text minW="36px" textAlign="center" fontWeight="800" fontSize="16px">{qty}</Text>
            <Button size="md" h="44px" w="44px" borderRadius="full" variant="outline" onClick={() => setQty((qv) => qv + 1)}>+</Button>
          </Flex>

          <Flex direction={{ base: 'column', sm: 'row' }} gap={3} mt={8}>
            <Button flex="1" size="lg" h="54px" bg="black" color="white" borderRadius="full" _hover={{ bg: 'gray.800' }} onClick={() => { addToCart(product, qty, size); navigate('/cart') }}>
              Add to bag — {product.priceLabel}
            </Button>
            <Button size="lg" h="54px" borderRadius="full" w={{ base: '100%', sm: 'auto' }} variant="outline" colorScheme={wished ? 'red' : 'black'} onClick={() => toggleWishlist(product)}>
              {wished ? '♥ Saved' : '♡ Wishlist'}
            </Button>
          </Flex>
          <Box mt={5} p={4} border="1px solid" borderColor="gray.200" borderRadius="12px" bg="#F7F5F2" fontSize="sm" color="gray.700">
            Free returns within 30 days · No risk, 90-day sweat test · Earn Studio Points on every order
          </Box>
        </Box>
      </Flex>

      {related.length > 0 && (
        <Box mt={{ base: 12, md: 16 }}>
          <Heading fontSize={{ base: '22px', md: '28px' }} fontWeight="800" lineHeight="1.3">You may also like</Heading>
          <SimpleGrid columns={{ base: 2, md: 4 }} columnGap={{ base: '14px', sm: '18px', md: '24px' }} rowGap={{ base: '28px', md: '40px' }} mt={8}>
            {related.map((p, i) => <ProductCard key={p.id} product={p} lazy={i > 1} />)}
          </SimpleGrid>
        </Box>
      )}
    </Box>
  )
}
