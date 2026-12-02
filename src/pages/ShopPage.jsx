import { Box, Button, Flex, Heading, SimpleGrid, Text } from '@chakra-ui/react'
import React, { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { MdOutlineSearch, MdArrowDropDown } from 'react-icons/md'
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

  return (
    <Box bg="#FFFFFF">
      <Box maxW="1400px" mx="auto" px={{ base: 4, md: 8, lg: 12 }} pt={{ base: 8, md: 10 }}>
        <Heading fontSize={{ base: '36px', md: '48px' }} fontWeight="700" lineHeight="1.15" letterSpacing="-0.02em">
          Shop
        </Heading>
        <Text mt={3} fontSize={{ base: '14px', md: '15px' }} color="#4B5563">
          Women's &amp; accessories — built for training, styled for daily life.
        </Text>

        <Flex mt={8} direction={{ base: 'column', md: 'row' }} gap={4} align={{ base: 'stretch', md: 'center' }} justify="space-between">
          <Flex gap={2} flexWrap="wrap">
            {CATEGORIES.map((c) => {
              const active = category === c
              return (
                <Button
                  key={c}
                  size="sm"
                  h="36px"
                  px={4}
                  borderRadius="4px"
                  bg={active ? '#111827' : 'white'}
                  color={active ? 'white' : '#111827'}
                  border="1px solid"
                  borderColor={active ? '#111827' : '#D1D5DB'}
                  fontWeight="600"
                  fontSize="13px"
                  _hover={{ borderColor: '#111827' }}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </Button>
              )
            })}
          </Flex>

          <Flex gap={3} align="center" flexWrap={{ base: 'wrap', md: 'nowrap' }}>
            <Box position="relative" flex="1" minW={{ base: '100%', md: '240px' }}>
              <Box position="absolute" left="12px" top="50%" transform="translateY(-50%)"><MdOutlineSearch size={16} color="#6B7280" /></Box>
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search products"
                style={{ width: '100%', height: 36, padding: '0 32px 0 34px', borderRadius: 4, border: '1px solid #D1D5DB', background: 'white', outline: 'none', fontSize: 13, color: '#111827' }}
              />
              {q && <button onClick={() => setQ('')} aria-label="Clear search" style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', border: 'none', background: 'transparent', color: '#6B7280', cursor: 'pointer', fontSize: 16 }}>×</button>}
            </Box>
            <Flex align="center" gap={2} flexShrink={0}>
              <Text fontSize="13px" color="#4B5563">Sort:</Text>
              <Box position="relative">
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  aria-label="Sort products"
                  style={{ height: 36, minWidth: 140, padding: '0 32px 0 12px', borderRadius: 4, border: '1px solid #D1D5DB', background: 'white', fontSize: 13, color: '#111827', appearance: 'none', cursor: 'pointer', outline: 'none' }}
                >
                  <option value="name">Name</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
                <Box position="absolute" right="8px" top="50%" transform="translateY(-50%)" pointerEvents="none"><MdArrowDropDown size={18} /></Box>
              </Box>
            </Flex>
          </Flex>
        </Flex>
      </Box>

      <Box maxW="1400px" mx="auto" px={{ base: 4, md: 8, lg: 12 }} py={8}>
        <Flex justify="space-between" align="center" flexWrap="wrap" gap={2}>
          <Text fontSize="14px" color="#6B7280"><strong style={{ color: '#111827' }}>{list.length} products</strong>{category !== 'All' && <> · {category}</>}{q.trim() && <> for "{q}"</>}</Text>
          {(category !== 'All' || q.trim() || sort !== 'name') && (
            <Button size="xs" variant="ghost" fontWeight="700" textDecoration="underline" onClick={clearAll}>Clear filters</Button>
          )}
        </Flex>

        {list.length === 0 ? (
          <Box textAlign="center" py={16} border="2px dashed" borderColor="#D1D5DB" borderRadius="20px" mt={8} px={6} bg="#FBFAF7">
            <Text fontSize="40px">🧦</Text>
            <Heading mt={3} fontSize="20px" fontWeight="800">Nothing matched that search</Heading>
            <Text mt={2} color="#6B7280">Try "Wunder", "Scuba" or clear filters.</Text>
            <Button mt={6} bg="#111827" color="white" borderRadius="full" px={8} h="48px" onClick={clearAll}>Clear filters</Button>
          </Box>
        ) : (
          <SimpleGrid columns={{ base: 2, sm: 2, md: 3, lg: 4 }} columnGap={{ base: '14px', sm: '18px', md: '24px' }} rowGap={{ base: '28px', md: '40px' }} mt={8}>
            {list.map((p, i) => <ProductCard key={p.id} product={p} lazy={i > 3} />)}
          </SimpleGrid>
        )}
      </Box>
    </Box>
  )
}
