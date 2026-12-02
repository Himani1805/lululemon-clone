import { Box, Button, Flex, Heading, SimpleGrid, Text } from '@chakra-ui/react'
import React, { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { MdOutlineSearch, MdArrowDropDown } from 'react-icons/md'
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
      {/* Header band — clean white/ivory, centered like original but premium */}
      <Box bg="#FBFAF7" borderBottom="1px solid" borderColor="#ECE8E1">
        <Box maxW="1400px" mx="auto" px={{ base: 5, md: 8, lg: 12 }} pt={10} pb={10}>
          <Flex gap={2} align="center" justify="center" fontSize="12px" color="#6B7280">
            <Link to="/">Home</Link><Text>/</Text><Text fontWeight="700" color="#111827">Shop</Text>
          </Flex>
          <Flex align="center" justify="center" gap={3} mt={5}>
            <Box w="32px" h="1px" bg="#111827" />
            <Text fontSize="11px" fontWeight="800" letterSpacing="0.22em" color="#6B7280" textTransform="uppercase">Wunder · Train · Gifts</Text>
            <Box w="32px" h="1px" bg="#111827" />
          </Flex>
          <Heading mt={4} textAlign="center" fontSize={{ base: '42px', sm: '54px', lg: '60px' }} lineHeight="1.08" fontWeight="800" letterSpacing="-0.03em">
            Shop
          </Heading>
          <Text mt={4} textAlign="center" fontSize={{ base: '14px', md: '16px' }} color="#4B5563" lineHeight="1.7" maxW="560px" mx="auto">
            Women's &amp; accessories — built for training, styled for daily life. Free shipping over ${FREE_SHIP}.
          </Text>
          <Flex justify="center" mt={6} flexWrap="wrap" gap={3}>
            <Box bg="white" border="1px solid" borderColor="#ECE8E1" borderRadius="full" px={5} py={2} fontSize="13px" fontWeight="700">Free shipping over ${FREE_SHIP}</Box>
            <Box bg="white" border="1px solid" borderColor="#ECE8E1" borderRadius="full" px={5} py={2} fontSize="13px" fontWeight="700">{PRODUCTS.length} pieces</Box>
          </Flex>
        </Box>
      </Box>

      {/* Filter toolbar — white, sticky, clearly bordered */}
      <Box position="sticky" top="65px" zIndex={40} bg="white" borderBottom="1px solid" borderColor="#ECE8E1" boxShadow="0 4px 16px rgba(0,0,0,0.04)">
        <Box maxW="1400px" mx="auto" px={{ base: 4, md: 8, lg: 12 }} py={4}>
          <Flex direction={{ base: 'column', md: 'row' }} gap={4} align={{ base: 'stretch', md: 'center' }} justify="space-between">
            <Flex gap={3} flexWrap="wrap" align="center">
              {CATEGORIES.map((c) => {
                const active = category === c
                return (
                  <Button
                    key={c}
                    size="sm"
                    h="44px"
                    px={6}
                    borderRadius="full"
                    bg={active ? '#111827' : 'white'}
                    color={active ? 'white' : '#111827'}
                    border="1px solid"
                    borderColor={active ? '#111827' : '#D1D5DB'}
                    fontWeight="700"
                    fontSize="13px"
                    onClick={() => setCategory(c)}
                  >
                    {c} · {countFor(c)}
                  </Button>
                )
              })}
            </Flex>

            <Flex gap={3} flexWrap="wrap">
              <Box position="relative" flex="1" minW={{ base: '100%', md: '260px' }}>
                <Box position="absolute" left="16px" top="50%" transform="translateY(-50%)"><MdOutlineSearch size={18} color="#374151" /></Box>
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search leggings, bags, socks…"
                  style={{ width: '100%', height: 44, padding: '0 44px 0 42px', borderRadius: 999, border: '1.5px solid #D1D5DB', background: 'white', outline: 'none', fontSize: 14, color: '#111827' }}
                />
                {q && <button onClick={() => setQ('')} aria-label="Clear search" style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', border: 'none', background: '#111827', color: '#fff', borderRadius: 999, width: 26, height: 26, cursor: 'pointer', fontSize: 14 }}>×</button>}
              </Box>

              <Box position="relative" flexShrink={0}>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  style={{ height: 44, padding: '0 40px 0 18px', borderRadius: 999, border: '1.5px solid #D1D5DB', background: 'white', fontSize: 13, fontWeight: 700, color: '#111827', appearance: 'none', cursor: 'pointer', outline: 'none' }}
                  aria-label="Sort products"
                >
                  <option value="name">Sort: Name</option>
                  <option value="price-low">Sort: Price low → high</option>
                  <option value="price-high">Sort: Price high → low</option>
                </select>
                <Box position="absolute" right="14px" top="50%" transform="translateY(-50%)" pointerEvents="none"><MdArrowDropDown size={20} /></Box>
              </Box>
            </Flex>
          </Flex>
        </Box>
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
