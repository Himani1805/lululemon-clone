import { Box, Flex, Link as ChakraLink, Text } from '@chakra-ui/react'
import React from 'react'

export default function Header() {
  return (
    <>
      <Box bg="black" color="white" px={{ base: 3, md: 6 }} py={2.5}>
        <Box maxW="1400px" mx="auto" display="grid" gridTemplateColumns={{ base: '1fr', md: '1fr auto 1fr' }} alignItems="center" gap={2}>
          <Text fontSize={{ base: 'xs', md: 'sm' }} textAlign="center" gridColumn={{ base: '1', md: '2' }}>
            <strong>Wrap up gifts</strong> the Radio City Rockettes&reg; swear by.{' '}
            <ChakraLink href="/shop" color="white" textDecoration="underline" textUnderlineOffset="2px" fontWeight="800" _hover={{ opacity: 0.8, color: 'white' }}>Shop What&apos;s New</ChakraLink>
          </Text>
          <Flex gap={4} fontSize="xs" display={{ base: 'none', md: 'flex' }} gridColumn="3" justifyContent="flex-end" whiteSpace="nowrap">
            <ChakraLink href="/shop" color="white" _hover={{ opacity: 0.8, color: 'white' }}>Store Locator</ChakraLink>
            <ChakraLink href="/shop" color="white" _hover={{ opacity: 0.8, color: 'white' }}>Gift Cards</ChakraLink>
            <ChakraLink href="/shop" color="white" _hover={{ opacity: 0.8, color: 'white' }}>Get Help</ChakraLink>
            <ChakraLink href="/shop" color="white" _hover={{ opacity: 0.8, color: 'white' }}>USA</ChakraLink>
          </Flex>
        </Box>
      </Box>

      <Box bg="#FEF3C7" color="#78350F" borderBottom="1px solid" borderColor="#FCD34D" px={{ base: 3, md: 6 }} py={2} role="note">
        <Text fontSize={{ base: 'xs', md: 'sm' }} textAlign="center" maxW="1400px" mx="auto">
          <strong>Demo project for learning.</strong> This is a student UI project — not the official lululemon store. Nothing here is for sale and no payments or personal data are collected.
        </Text>
      </Box>
    </>
  )
}
