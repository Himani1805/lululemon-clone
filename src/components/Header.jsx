import { Box, Text } from '@chakra-ui/react'
import React from 'react'

export default function Header() {
  return (
    <Box bg="#FEF3C7" color="#78350F" borderBottom="1px solid" borderColor="#FCD34D" px={{ base: 3, md: 6 }} py={2} role="note">
      <Text fontSize={{ base: 'xs', md: 'sm' }} textAlign="center" maxW="1400px" mx="auto">
        <strong>Demo project for learning.</strong> This is a student UI project — not the official lululemon store. Nothing here is for sale and no payments or personal data are collected.
      </Text>
    </Box>
  )
}
