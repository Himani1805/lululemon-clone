import { Box, Button, Flex, Heading, SimpleGrid, Text } from '@chakra-ui/react'
import React, { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { MdOutlineSearch } from 'react-icons/md'
import { PRODUCTS } from '../data/products'
import ProductCard from '../components/ProductCard'

const CATEGORIES = ['All', 'Women', 'Accessories']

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

  const clearAll = () => { setQ(''); setCategory('All'); setSort('name') }
  const filtered = category !== 'All' || q.trim() || sort !== 'name'

  return (
    <Box maxW="1400px" mx="auto" px={{ base: 4, md: 8, lg: 12 }} pt={{ base: 6, md: 8 }} pb={16}>
      <Flex gap={2} fontSize="12px" color="#6B7280">
        <Link to="/">Home</Link><Text>/</Text><Text color="#111827">Shop</Text>
      </Flex>

      <Flex mt={4} align="baseline" gap={3} flexWrap="wrap">
        <Heading fontSize={{ base: '32px', md: '40px' }} fontWeight="800" letterSpacing="-0.02em" lineHeight="1.2">
          {category === 'All' ? 'Shop all' : category}
        </Heading>
        <Text fontSize="15px" color="#6B7280">({list.length})</Text>
      </Flex>

      <Flex
        mt={6}
        direction={{ base: 'column', md: 'row' }}
        justify="space-between"
        align={{ base: 'stretch', md: 'center' }}
        gap={4}
        borderBottom="1px solid"
        borderColor="#E5E7EB"
      >
        <Flex gap={{ base: 5, md: 7 }}>
          {CATEGORIES.map((c) => {
            const active = category === c
            return (
              <button
                key={c}
                onClick={() => setCategory(c)}
                style={{
                  padding: '12px 0',
                  marginBottom: -1,
                  border: 'none',
                  borderBottom: active ? '2px solid #111827' : '2px solid transparent',
                  background: 'transparent',
                  fontSize: 14,
                  fontWeight: active ? 700 : 500,
                  color: active ? '#111827' : '#6B7280',
                  cursor: 'pointer',
                }}
              >
                {c}
              </button>
            )
          })}
        </Flex>

        <Flex gap={5} align="center" pb={{ base: 3, md: 0 }}>
          <Flex align="center" gap={2} borderBottom="1px solid" borderColor="#D1D5DB" py={1.5} flex={{ base: 1, md: 'unset' }} w={{ md: '240px' }}>
            <MdOutlineSearch size={17} color="#6B7280" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search"
              aria-label="Search products"
              style={{ border: 'none', outline: 'none', background: 'transparent', fontSize: 14, flex: 1, minWidth: 0, color: '#111827' }}
            />
            {q && (
              <button onClick={() => setQ('')} aria-label="Clear search" style={{ border: 'none', background: 'transparent', cursor: 'pointer', fontSize: 16, color: '#6B7280' }}>×</button>
            )}
          </Flex>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort products"
            style={{ border: 'none', background: 'transparent', fontSize: 14, fontWeight: 600, color: '#111827', cursor: 'pointer', outline: 'none', padding: '6px 0' }}
          >
            <option value="name">Sort: Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </Flex>
      </Flex>

      {filtered && (
        <Flex mt={4} justify="flex-end">
          <Button size="xs" variant="ghost" fontWeight="600" textDecoration="underline" onClick={clearAll}>Clear filters</Button>
        </Flex>
      )}

      {list.length === 0 ? (
        <Box textAlign="center" py={20}>
          <Heading fontSize="20px" fontWeight="700">No products found</Heading>
          <Text mt={2} color="#6B7280">Try a different search or category.</Text>
          <Button mt={6} bg="#111827" color="white" borderRadius="full" px={8} onClick={clearAll}>Clear filters</Button>
        </Box>
      ) : (
        <SimpleGrid columns={{ base: 2, md: 3, lg: 4 }} columnGap={{ base: '14px', md: '24px' }} rowGap={{ base: '28px', md: '40px' }} mt={8}>
          {list.map((p, i) => <ProductCard key={p.id} product={p} lazy={i > 3} />)}
        </SimpleGrid>
      )}
    </Box>
  )
}
