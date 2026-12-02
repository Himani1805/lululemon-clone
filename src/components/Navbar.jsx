import { Box, Button, Flex, HStack, Input, Text } from '@chakra-ui/react'
import React from 'react'
import { Link } from 'react-router-dom'
import { FaRegCircleUser } from 'react-icons/fa6'
import { RiHeart2Line } from 'react-icons/ri'
import { BsCart } from 'react-icons/bs'
import { MdOutlineSearch } from 'react-icons/md'

const NAV = [
  { label: 'Women', to: '/shop' },
  { label: 'Men', to: '/shop' },
  { label: 'Accessories', to: '/shop' },
  { label: 'Shoes', to: '/shop' },
  { label: "What's New", to: '/shop' },
  { label: 'Gifts', to: '/shop', red: true },
]

export default function Navbar() {
  return (
    <Flex bg="white" borderBottom="1px solid" borderColor="gray.200" px={{ base: 3, md: 6 }} py={3} align="center" gap={4}>
      <Link to="/">
        <img src="https://corporate.lululemon.com/~/media/Images/L/Lululemon/logo/logo-black-full.svg" alt="lululemon" width="140" />
      </Link>
      <HStack spacing={5} display={{ base: 'none', md: 'flex' }}>
        {NAV.map((item) => (
          <Link key={item.label} to={item.to}>
            <Text fontWeight="700" fontSize="sm" color={item.red ? 'red.600' : 'black'} _hover={{ textDecoration: 'underline' }}>
              {item.label}
            </Text>
          </Link>
        ))}
      </HStack>
      <Flex ml="auto" align="center" gap={4}>
        <Link to="/shop">
          <Button size="sm" variant="outline" colorScheme="black" leftIcon={<MdOutlineSearch />}>Search</Button>
        </Link>
        <Link to="/wishlist" aria-label="Wishlist"><RiHeart2Line size={22} /></Link>
        <Link to="/cart" aria-label="Cart"><BsCart size={22} /></Link>
        <FaRegCircleUser size={22} />
      </Flex>
    </Flex>
  )
}
