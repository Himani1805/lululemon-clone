import { Badge, Box, Button, Flex, HStack, IconButton, Input, Text } from '@chakra-ui/react'
import React, { useState } from 'react'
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
  const navigate = useNavigate()

  const submit = (e) => {
    e.preventDefault()
    setOpen(false)
    navigate(q.trim() ? `/shop?q=${encodeURIComponent(q.trim())}` : '/shop')
  }

  return (
    <Box bg="white" borderBottom="1px solid" borderColor="gray.200" position="sticky" top={0} zIndex={50}>
      <Flex px={{ base: 3, md: 6 }} py={3} align="center" gap={3} maxW="1400px" mx="auto">
        <IconButton display={{ base: 'flex', md: 'none' }} aria-label="Menu" variant="ghost" onClick={() => setOpen(!open)}>
          {open ? <MdClose size={24} /> : <MdMenu size={24} />}
        </IconButton>

        <Link to="/" aria-label="Home">
          <img src="/images/logo.svg" alt="lululemon" style={{ width: '120px', height: 'auto', display: 'block' }} />
        </Link>

        <HStack spacing={5} display={{ base: 'none', md: 'flex' }} ml={4}>
          {NAV.map((item) => (
            <Link key={item.label} to={item.to}>
              <Text fontWeight="700" fontSize="sm" color={item.red ? 'red.600' : 'black'} _hover={{ textDecoration: 'underline' }}>{item.label}</Text>
            </Link>
          ))}
        </HStack>

        <Flex ml="auto" align="center" gap={2} bg="gray.100" borderRadius="full" px={3} py={1.5} display={{ base: 'none', md: 'flex' }}>
          <MdOutlineSearch size={18} />
          <form onSubmit={submit}>
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" size="xs" bg="transparent" border="none" _focus={{ outline: 'none', boxShadow: 'none' }} w="140px" />
          </form>
        </Flex>

        <Flex align="center" gap={4} ml={{ base: 'auto', md: 2 }}>
          <Link to="/wishlist" aria-label="Wishlist">
            <Box position="relative">
              <RiHeart2Line size={22} />
              {wishlist.length > 0 && (
                <Badge position="absolute" top="-8px" right="-10px" bg="black" color="white" borderRadius="full" fontSize="10px" px={1.5}>{wishlist.length}</Badge>
              )}
            </Box>
          </Link>
          <Link to="/cart" aria-label="Cart">
            <Box position="relative">
              <BsCart size={22} />
              {cartCount > 0 && (
                <Badge position="absolute" top="-8px" right="-10px" bg="black" color="white" borderRadius="full" fontSize="10px" px={1.5}>{cartCount}</Badge>
              )}
            </Box>
          </Link>
          <FaRegCircleUser size={22} display={{ base: 'none', sm: 'block' }} />
        </Flex>
      </Flex>

      {/* Mobile menu */}
      {open && (
        <Box display={{ base: 'block', md: 'none' }} px={4} pb={4} borderTop="1px solid" borderColor="gray.100">
          <form onSubmit={submit} style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products…" size="sm" />
            <Button type="submit" size="sm" bg="black" color="white">Go</Button>
          </form>
          <Flex direction="column" gap={1}>
            {NAV.map((item) => (
              <Link key={item.label} to={item.to} onClick={() => setOpen(false)}>
                <Text py={2} fontWeight="700" fontSize="sm" color={item.red ? 'red.600' : 'black'} borderBottom="1px solid" borderColor="gray.100">{item.label}</Text>
              </Link>
            ))}
          </Flex>
        </Box>
      )}
    </Box>
  )
}
