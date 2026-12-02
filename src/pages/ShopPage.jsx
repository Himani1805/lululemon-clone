import { Box, Button, Flex, Heading, SimpleGrid, Text } from '@chakra-ui/react'
import React, { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { MdOutlineSearch } from 'react-icons/md'
import { PRODUCTS } from '../data/products'
import ProductCard from '../components/ProductCard'

const CATEGORIES = ['All', 'Women', 'Accessories']
const FREE_SHIP = 75

function countFor(cat) {
  if (cat === 'All') return PRODUCTS.length
  return PRODUCTS.filter((p) => p.category === cat).length
}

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
      {/* Premium header band — ivory, editorial */}
      <Box bg="#FBFAF7" borderBottom="1px solid" borderColor="#ECE8E1">
        <Box maxW="1400px" mx="auto" px={{ base: 5, md: 8, lg: 12 }} py={{ base: 10, md: 14 }}>
          <Flex direction={{ base: 'column', md: 'row' }} justify="space-between" align={{ base: 'flex-start', md: 'flex-end' }} gap={6}>
            <Box maxW="640px">
              <Flex gap={2} align="center" fontSize="12px" color="#6B7280">
                <Link to="/">Home</Link><Text>/</Text><Text fontWeight="700" color="#111827">Shop</Text>
              </Flex>
              <Flex align="center" gap={3} mt={5}>
                <Box w="32px" h="1px" bg="#111827" />
                <Text fontSize="11px" fontWeight="800" letterSpacing="0.22em" color="#6B7280" textTransform="uppercase">Wunder · Train · Gifts</Text>
              </Flex>
              <Heading mt={4} fontSize={{ base: '44px', sm: '56px', lg: '64px' }} lineHeight="1.06" fontWeight="800" letterSpacing="-0.035em">
                Shop <Box as="span" fontStyle="italic" fontWeight="600">all</Box>
              </Heading>
              <Text mt={4} fontSize={{ base: '15px', md: '17px' }} color="#4B5563" lineHeight="1.7" maxW="520px">
                Women's & accessories — built for training, styled for daily life.
              </Text>
            </Box>

            <Box bg="white" border="1px solid" borderColor="#ECE8E1" borderRadius="16px" p={5} minW={{ base: '100%', sm: '260px' }}>
              <Text fontSize="11px" fontWeight="800" letterSpacing="0.16em" textTransform="uppercase" color="#6B7280">Free shipping</Text>
              <Text fontWeight="800" fontSize="20px" mt={1}>Over ${FREE_SHIP}</Text>
              <Text fontSize="13px" color="#6B7280" mt={1}>{PRODUCTS.length} pieces · 90-day sweat test</Text>
            </Box>
          </Flex>
        </Box>
      </Box>

      {/* Filter toolbar — clean white bar */}
      <Box position="sticky" top="61px" zIndex={40} bg="white" borderBottom="1px solid" borderColor="#ECE8E1">
        <Box maxW="1400px" mx="auto" px={{ base: 5, md: 8, lg: 12 }} py={4}>
          <Flex direction={{ base: 'column', lg: 'row' }} gap={4} align={{ base: 'stretch', lg: 'center' }} justify="space-between">
            <Flex gap={2} flexWrap="wrap" align="center">
              {CATEGORIES.map((c) => {
                const active = category === c
                return (
                  <Button
                    key={c}
                    size="sm"
                    h="42px"
                    px={5}
                    borderRadius="full"
                    bg={active ? '#111827' : 'white'}
                    color={active ? 'white' : '#111827'}
                    border="1px solid"
                    borderColor={active ? '#111827' : '#E5E7EB'}
                    fontWeight={active ? '800' : '600'}
                    fontSize="13px"
                    _hover={{ bg: active ? '#000' : '#F9FAFB' }}
                    onClick={() => setCategory(c)}
                  >
                    {c} <Box as="span" ml={2} fontSize="11px" opacity={0.7} fontWeight="700">{countFor(c)}</Box>
                  </Button>
                )
              })}
            </Flex>

            <Flex gap={3} align="center" flex={{ base: 'unset', lg: 'unset' }}>
              <Flex align="center" gap={2} bg="#F9FAFB" border="1px solid" borderColor="#E5E7EB" borderRadius="full" px={4} py={2} flex="1" minW={{ base: '100%', lg: '280px' }}>
                <MdOutlineSearch size={18} color="#6B7280" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search leggings, bags, socks…" style={{ border: 'none', background: 'transparent', outline: 'none', flex: 1, fontSize: 13 }} />
                {q && <button onClick={() => setQ('')} aria-label="Clear search" style={{ border: 'none', background: '#111827', color: '#fff', borderRadius: 999, width: 24, height: 24, cursor: 'pointer', lineHeight: '24px', fontSize: 14 }}>×</button>}
              </Flex>
              <Flex align="center" gap={2} flexShrink={0}>
                <Text fontSize="12px" fontWeight="700" letterSpacing="0.06em" textTransform="uppercase" color="#6B7280" whiteSpace="nowrap">Sort</Text>
                <select value={sort} onChange={(e) => setSort(e.target.value)} style={{ height: 42, padding: '0 14px', borderRadius: 999, border: '1px solid #E5E7EB', background: 'white', fontSize: 13, fontWeight: 600 }}>
                  <option value="name">Name</option>
                  <option value="price-low">Price: Low → High</option>
                  <option value="price-high">Price: High → Low</option>
                </select>
              </Flex>
            </Flex>
          </Flex>
        </Box>
      </Box>

      <Box maxW="1400px" mx="auto" px={{ base: 5, md: 8, lg: 12 }} py={10}>
        <Flex justify="space-between" align="center" flexWrap="wrap" gap={3}>
          <Text fontSize="13px" color="#6B7280">
            <strong style={{ color: '#111827' }}>{list.length}</strong> product{list.length !== 1 ? 's' : ''}
            {category !== 'All' && <> in <strong style={{ color: '#111827' }}>{category}</strong></>}
            {q.trim() && <> matching "<strong style={{ color: '#111827' }}>{q}</strong>"</>}
          </Text>
          {(category !== 'All' || q.trim() || sort !== 'name') && (
            <Button size="xs" variant="ghost" fontWeight="700" textDecoration="underline" onClick={clearAll}>Clear all filters</Button>
          )}
        </Flex>

        {list.length === 0 ? (
          <Box textAlign="center" py={20} border="1px dashed" borderColor="#D1D5DB" borderRadius="20px" mt={8} px={6} bg="#FBFAF7">
            <Text fontSize="44px">🧦</Text>
            <Heading mt={3} fontSize="22px" fontWeight="800">Nothing matched that search</Heading>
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
