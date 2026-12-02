import { Box, Button, Flex, Heading, Image, SimpleGrid, Text } from '@chakra-ui/react'
import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { PRODUCTS } from '../data/products'

const CATEGORIES = ['All', 'Women', 'Accessories']

export default function ShopPage() {
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('name')

  const list = useMemo(() => {
    let items = category === 'All' ? [...PRODUCTS] : PRODUCTS.filter((p) => p.category === category)
    if (sort === 'price-low') items.sort((a, b) => a.price - b.price)
    if (sort === 'price-high') items.sort((a, b) => b.price - a.price)
    if (sort === 'name') items.sort((a, b) => a.name.localeCompare(b.name))
    return items
  }, [category, sort])

  return (
    <Box maxW="1200px" mx="auto" px={4} py={10}>
      <Heading fontSize={{ base: '3xl', md: '5xl' }}>Shop</Heading>
      <Text mt={2} color="gray.600">Women's & accessories — built for training, styled for daily life.</Text>

      <Flex gap={3} mt={6} flexWrap="wrap" align="center" justify="space-between">
        <Flex gap={2} flexWrap="wrap">
          {CATEGORIES.map((c) => (
            <Button key={c} size="sm" variant={category === c ? 'solid' : 'outline'} colorScheme="black" onClick={() => setCategory(c)}>{c}</Button>
          ))}
        </Flex>
        <Flex gap={2} align="center">
          <Text fontSize="sm">Sort:</Text>
          <select value={sort} onChange={(e) => setSort(e.target.value)} style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid #ccc' }}>
            <option value="name">Name</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </Flex>
      </Flex>

      <SimpleGrid columns={{ base: 2, md: 3, lg: 4 }} spacing={5} mt={8}>
        {list.map((p) => (
          <Link key={p.id} to={`/product/${p.id}`}>
            <Box border="1px solid" borderColor="gray.200" borderRadius="12px" overflow="hidden" bg="white" _hover={{ shadow: 'md' }}>
              <Image src={p.src} alt={p.name} h="220px" w="100%" objectFit="cover" />
              <Box p={3}>
                <Text fontSize="sm" fontWeight="600" noOfLines={2}>{p.name}</Text>
                <Text fontSize="sm" mt={1}>{p.priceLabel} · {p.category}</Text>
              </Box>
            </Box>
          </Link>
        ))}
      </SimpleGrid>
    </Box>
  )
}
