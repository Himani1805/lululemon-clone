import { Box, Button, Flex, Heading, Image, SimpleGrid, Text } from '@chakra-ui/react'
import React, { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { PRODUCTS } from '../data/products'
import { useShop } from '../context/ShopContext'

const CATEGORIES = ['All', 'Women', 'Accessories']

export default function ShopPage() {
  const [searchParams] = useSearchParams()
  const initialQ = searchParams.get('q') || ''
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('name')
  const [q, setQ] = useState(initialQ)
  const { toggleWishlist, isWishlist } = useShop()

  const list = useMemo(() => {
    let items = category === 'All' ? [...PRODUCTS] : PRODUCTS.filter((p) => p.category === category)
    if (q.trim()) {
      const needle = q.trim().toLowerCase()
      items = items.filter((p) => p.name.toLowerCase().includes(needle) || p.category.toLowerCase().includes(needle))
    }
    if (sort === 'price-low') items.sort((a, b) => a.price - b.price)
    if (sort === 'price-high') items.sort((a, b) => b.price - a.price)
    if (sort === 'name') items.sort((a, b) => a.name.localeCompare(b.name))
    return items
  }, [category, sort, q])

  return (
    <Box maxW="1400px" mx="auto" px={{ base: 4, md: 6 }} py={{ base: 6, md: 10 }}>
      <Heading fontSize={{ base: '3xl', md: '5xl' }}>Shop</Heading>
      <Text mt={2} color="gray.600" fontSize={{ base: 'sm', md: 'md' }}>Women's & accessories — built for training, styled for daily life.</Text>

      <Flex direction={{ base: 'column', sm: 'row' }} gap={3} mt={6} align={{ base: 'stretch', sm: 'center' }} justify="space-between">
        <Flex gap={2} flexWrap="wrap">
          {CATEGORIES.map((c) => (
            <Button key={c} size="sm" flex={{ base: '1', sm: 'unset' }} variant={category === c ? 'solid' : 'outline'} colorScheme="black" onClick={() => setCategory(c)}>{c}</Button>
          ))}
        </Flex>
        <Flex gap={2} align="center">
          <Text fontSize="sm" whiteSpace="nowrap">Sort:</Text>
          <select value={sort} onChange={(e) => setSort(e.target.value)} style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid #ccc', flex: 1 }}>
            <option value="name">Name</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </Flex>
      </Flex>

      <Box mt={4}>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products…" style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid #d1d5db' }} />
      </Box>

      <Text mt={4} fontSize="sm" color="gray.600">{list.length} products {q && <>for "{q}"</>}</Text>

      {list.length === 0 ? (
        <Box textAlign="center" py={16}>
          <Text color="gray.600">No products found. Try another search.</Text>
          <Button mt={4} bg="black" color="white" onClick={() => { setQ(''); setCategory('All') }}>Clear filters</Button>
        </Box>
      ) : (
        <SimpleGrid columns={{ base: 2, sm: 2, md: 3, lg: 4 }} spacing={{ base: 3, md: 5 }} mt={6}>
          {list.map((p) => (
            <Box key={p.id} border="1px solid" borderColor="gray.200" borderRadius="12px" overflow="hidden" bg="white" position="relative" _hover={{ shadow: 'md' }}>
              <Link to={`/product/${p.id}`}>
                <Box bg="#F7F5F2">
                  <Image src={p.src} alt={p.name} w="100%" aspectRatio="3/4" objectFit="cover" />
                </Box>
                <Box p={3}>
                  <Text fontSize="sm" fontWeight="600" noOfLines={2} minH="36px">{p.name}</Text>
                  <Text fontSize="sm" mt={1}>{p.priceLabel} · {p.category}</Text>
                </Box>
              </Link>
              <Button size="xs" position="absolute" top="8px" right="8px" borderRadius="full" bg="white" border="1px solid" borderColor="gray.200" onClick={() => toggleWishlist(p)} aria-label="Wishlist">
                {isWishlist(p.id) ? '♥' : '♡'}
              </Button>
            </Box>
          ))}
        </SimpleGrid>
      )}
    </Box>
  )
}
