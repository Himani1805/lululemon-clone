import { Badge, Box, Button, Flex, HStack, IconButton, Input, Text } from '@chakra-ui/react'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaRegCircleUser } from 'react-icons/fa6'
import { RiHeart2Line } from 'react-icons/ri'
import { BsCart } from 'react-icons/bs'
import { MdOutlineSearch, MdMenu, MdClose } from 'react-icons/md'
import { useShop } from '../context/ShopContext'

const NAV = [
  { label: 'Women', to: '/shop' },
  { label: 'Men', to: '/shop' },
  { label: 'Accessories', to: '/shop' },
  { label: 'Shoes', to: '/shop' },
  { label: "What's New", to: '/shop' },
  { label: 'Gifts', to: '/shop', red: true },
]

export default function Navbar() {
  const { cartCount, wishlist } = useShop()
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const submit = (e) => {
    e.preventDefault()
    setOpen(false)
    navigate(q.trim() ? `/shop?q=${encodeURIComponent(q.trim())}` : '/shop')
  }

  return (
    <Box bg="white" borderBottom="1px solid" borderColor="gray.200" position="sticky" top={0} zIndex={50} boxShadow={scrolled ? '0 6px 24px rgba(0,0,0,0.08)' : 'none'}>
      <Flex px={{ base: 3, md: 6 }} py={3} align="center" gap={3} maxW="1400px" mx="auto">
        <IconButton display={{ base: 'flex', lg: 'none' }} aria-label="Toggle menu" variant="ghost" onClick={() => setOpen(!open)}>
          {open ? <MdClose size={24} /> : <MdMenu size={24} />}
        </IconButton>

        <Link to="/" aria-label="lululemon home">
          <Flex align="center" gap={2}>
            <Box as="span" display="flex" alignItems="center" justifyContent="center" w="28px" h="28px" borderRadius="full" bg="#E31837" color="white" fontSize="16px" fontWeight="900" fontStyle="italic">A</Box>
            <Text fontWeight="800" fontSize={{ base: '16px', md: '18px' }} letterSpacing="-0.02em" whiteSpace="nowrap">lululemon</Text>
          </Flex>
        </Link>

        <HStack gap={{ lg: 4, xl: 5 }} display={{ base: 'none', lg: 'flex' }} ml={{ lg: 3, xl: 4 }}>
          {NAV.map((item) => (
            <Link key={item.label} to={item.to}>
              <Text fontWeight="700" fontSize="sm" whiteSpace="nowrap" color={item.red ? 'red.600' : 'black'} _hover={{ textDecoration: 'underline' }}>{item.label}</Text>
            </Link>
          ))}
        </HStack>

        <Flex ml="auto" align="center" gap={2} bg="gray.100" borderRadius="full" px={3} py={1.5} display={{ base: 'none', xl: 'flex' }} _focusWithin={{ bg: 'gray.200' }}>
          <MdOutlineSearch size={18} />
          <form onSubmit={submit}><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" style={{ border: 'none', background: 'transparent', outline: 'none', width: 140, fontSize: 13 }} /></form>
        </Flex>

        <Flex align="center" gap={4} ml={{ base: 'auto', xl: 2 }}>
          <Link to="/wishlist" aria-label={`Wishlist, ${wishlist.length} items`}>
            <Box position="relative"><RiHeart2Line size={22} />{wishlist.length > 0 && <Badge position="absolute" top="-8px" right="-10px" bg="black" color="white" borderRadius="full" fontSize="10px" px={1.5}>{wishlist.length}</Badge>}</Box>
          </Link>
          <Link to="/cart" aria-label={`Bag, ${cartCount} items`}>
            <Box position="relative"><BsCart size={22} />{cartCount > 0 && <Badge position="absolute" top="-8px" right="-10px" bg="black" color="white" borderRadius="full" fontSize="10px" px={1.5}>{cartCount}</Badge>}</Box>
          </Link>
          <FaRegCircleUser size={22} display={{ base: 'none', sm: 'block' }} />
        </Flex>
      </Flex>

      {open && (
        <Box display={{ base: 'block', lg: 'none' }} px={4} pb={5} pt={2} borderTop="1px solid" borderColor="gray.100" maxH="70vh" overflowY="auto" bg="white">
          <form onSubmit={submit} style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products…" size="sm" />
            <Button type="submit" size="sm" bg="black" color="white">Go</Button>
          </form>
          <Flex direction="column">
            {NAV.map((item) => (
              <Link key={item.label} to={item.to} onClick={() => setOpen(false)}>
                <Text py={3} fontWeight="700" fontSize="sm" color={item.red ? 'red.600' : 'black'} borderBottom="1px solid" borderColor="gray.100">{item.label}</Text>
              </Link>
            ))}
            <Flex gap={3} pt={4}>
              <Link to="/wishlist" onClick={() => setOpen(false)}><Button size="sm" variant="outline" flex="1">Wishlist ({wishlist.length})</Button></Link>
              <Link to="/cart" onClick={() => setOpen(false)}><Button size="sm" bg="black" color="white" flex="1">Bag ({cartCount})</Button></Link>
            </Flex>
          </Flex>
        </Box>
      )}
    </Box>
  )
}
