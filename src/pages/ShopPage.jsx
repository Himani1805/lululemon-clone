import { Box, Button, Flex, Heading, SimpleGrid, Text } from '@chakra-ui/react'
import React, { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PRODUCTS } from '../data/products'
import ProductCard from '../components/ProductCard'

const CATEGORIES = ['All', 'Women', 'Accessories']
const FREE_SHIP = 75

export default function ShopPage() {
  const [searchParams] = useSearchParams()
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('name')
  const [q, setQ] = useState(searchParams.get('q') || '')

  useEffect(() => { setQ(searchParams.get('q') || '') }, [searchParams])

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
    <Box maxW="1400px" mx="auto" px={{ base: 4, md: 6 }} py={{ base: 8, md: 10 }}>
      <Box textAlign="center" maxW="720px" mx="auto">
        <Text fontSize="xs" fontWeight="800" letterSpacing="0.18em" textTransform="uppercase" color="gray.500">Wunder · Train · Gifts</Text>
        <Heading mt={2} fontSize={{ base: '34px', md: '48px' }} fontWeight="800" lineHeight="1.2">Shop</Heading>
        <Text mt={2} color="gray.600" fontSize={{ base: 'sm', md: 'md' }}>Women's & accessories — built for training, styled for daily life. Free shipping over ${FREE_SHIP}.</Text>
      </Box>

      <Flex direction={{ base: 'column', sm: 'row' }} gap={3} mt={8} align={{ base: 'stretch', sm: 'center' }} justify="space-between">
        <Flex gap={2} flexWrap="wrap">
          {CATEGORIES.map((c) => (
            <Button key={c} size="sm" flex={{ base: '1', sm: 'unset' }} variant={category === c ? 'solid' : 'outline'} colorScheme="black" borderRadius="full" onClick={() => setCategory(c)}>{c}</Button>
          ))}
        </Flex>
        <Flex gap={2} align="center">
          <Text fontSize="sm" whiteSpace="nowrap">Sort:</Text>
          <select value={sort} onChange={(e) => setSort(e.target.value)} style={{ padding: '8px 12px', borderRadius: 999, border: '1px solid #d1d5db', flex: 1, fontSize: 13 }}>
            <option value="name">Name</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </Flex>
      </Flex>

      <Box mt={4} position="relative">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search leggings, bags, socks…" style={{ width: '100%', padding: '13px 16px', borderRadius: 999, border: '1px solid #d1d5db', fontSize: 14 }} />
        {q && <button onClick={() => setQ('')} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', border: 'none', background: '#111827', color: '#fff', borderRadius: 999, width: 28, height: 28, cursor: 'pointer' }}>×</button>}
      </Box>

      <Text mt={5} fontSize="sm" color="gray.600">{list.length} product{list.length !== 1 ? 's' : ''} {q && <>for "<strong>{q}</strong>"</>}</Text>

      {list.length === 0 ? (
        <Box textAlign="center" py={20} border="1px dashed" borderColor="gray.300" borderRadius="16px" mt={8} px={6}>
          <Text fontSize="40px">🧦</Text>
          <Heading mt={3} fontSize="xl">Nothing matched that search</Heading>
          <Text mt={2} color="gray.600">Try "Wunder", "Scuba" or clear filters.</Text>
          <Button mt={6} bg="black" color="white" borderRadius="full" onClick={() => { setQ(''); setCategory('All') }}>Clear filters</Button>
        </Box>
      ) : (
        <SimpleGrid columns={{ base: 2, sm: 2, md: 3, lg: 4 }} columnGap={{ base: '14px', sm: '18px', md: '24px' }} rowGap={{ base: '28px', md: '40px' }} mt={10}>
          {list.map((p, i) => <ProductCard key={p.id} product={p} lazy={i > 3} />)}
        </SimpleGrid>
      )}
    </Box>
  )
}
