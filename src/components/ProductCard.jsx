import { Box, Image, Text, Button, Badge } from '@chakra-ui/react'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useShop } from '../context/ShopContext'

const FALLBACK = '/images/BrandStatement_D.webp'

export default function ProductCard({ product, lazy = false }) {
  const { toggleWishlist, isWishlist, addToCart } = useShop()
  const [err, setErr] = useState(false)
  const wished = isWishlist(product.id)

  return (
    <Box className="product-card" bg="white" borderRadius="14px" overflow="hidden" border="1px solid" borderColor="gray.200" position="relative" _hover={{ shadow: 'lg', transform: 'translateY(-3px)' }} transition="all 0.22s ease">
      <Link to={`/product/${product.id}`}>
        <Box bg="#F7F5F2" position="relative" overflow="hidden" minH={{ base: '200px', md: '260px' }}>
          <Image
            src={err ? FALLBACK : product.src}
            alt={product.name}
            w="100%"
            aspectRatio="3/4"
            objectFit="cover"
            onError={() => setErr(true)}
            loading={lazy ? 'lazy' : 'eager'}
            decoding="async"
          />
          {product.category && (
            <Badge position="absolute" top="10px" left="10px" bg="white" color="black" fontSize="10px" letterSpacing="0.06em" px={2} py={1} borderRadius="full" border="1px solid" borderColor="gray.200">
              {product.category}
            </Badge>
          )}
        </Box>
        <Box p={{ base: 4, md: 5 }} pt={{ base: 3, md: 4 }}>
          <Text fontSize="sm" fontWeight="700" noOfLines={2} lineHeight="1.45" minH="40px">{product.name}</Text>
          <Text mt={2} fontSize="sm" color="gray.700" mb={1}>
            <strong>{product.priceLabel}</strong>
            {product.rating ? ` · ★ ${product.rating}` : ''}
          </Text>
        </Box>
      </Link>

      <Button
        size="sm"
        position="absolute"
        top="10px"
        right="10px"
        borderRadius="full"
        bg="white"
        border="1px solid"
        borderColor="gray.200"
        boxShadow="sm"
        onClick={() => toggleWishlist(product)}
        aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
        color={wished ? 'red.500' : 'black'}
      >
        {wished ? '♥' : '♡'}
      </Button>

      <Button
        size="sm"
        w="calc(100% - 24px)"
        mx="12px"
        mb="12px"
        bg="black"
        color="white"
        _hover={{ bg: 'gray.800' }}
        onClick={() => addToCart(product, 1, 'M')}
      >
        Quick add to bag
      </Button>
    </Box>
  )
}
