import { Box, Flex, Text } from '@chakra-ui/react'
import React from 'react'
import { Link } from 'react-router-dom'

const LINKS = [
  { label: 'Store Locator', to: '/shop' },
  { label: 'Gift Cards', to: '/shop' },
  { label: 'Get Help', to: '/shop' },
  { label: 'USA', to: '/shop' },
]

export default function Header() {
  return (
    <Box bg="black" color="white" px={4} py={2}>
      <Flex justifyContent="space-between" align="center" flexWrap="wrap" gap={2}>
        <Text fontSize="sm"><strong>Wrap up gifts</strong> the Radio City Rockettes® swear by. <Link to="/shop" style={{ textDecoration: 'underline', fontWeight: 700 }}>Shop What's New</Link></Text>
        <Flex gap={4} fontSize="xs" display={{ base: 'none', md: 'flex' }}>
          {LINKS.map((link) => (
            <Link key={link.label} to={link.to}>{link.label}</Link>
          ))}
        </Flex>
      </Flex>
    </Box>
  )
}
