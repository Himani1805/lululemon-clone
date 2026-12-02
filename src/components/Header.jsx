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
    <Box bg="black" color="white" px={{ base: 3, md: 6 }} py={2}>
      <Flex justify="space-between" align="center" flexWrap="wrap" gap={2} maxW="1400px" mx="auto">
        <Text fontSize={{ base: 'xs', md: 'sm' }} textAlign="center" flex="1"><strong>Wrap up gifts</strong> the Radio City Rockettes® swear by. <Link to="/shop" style={{ textDecoration: 'underline', fontWeight: 700 }}>Shop What's New</Link></Text>
        <Flex gap={4} fontSize="xs" display={{ base: 'none', md: 'flex' }}>
          {LINKS.map((link) => (
            <Link key={link.label} to={link.to}>{link.label}</Link>
          ))}
        </Flex>
      </Flex>
    </Box>
  )
}
