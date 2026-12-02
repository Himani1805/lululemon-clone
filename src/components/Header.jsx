import { Box, Flex, Link as ChakraLink, Text } from '@chakra-ui/react'
import React from 'react'

export default function Header() {
  return (
    <>
      <Box bg="black" color="white" px={{ base: 3, md: 6 }} py={2} position="relative">
        <Flex maxW="1400px" mx="auto" align="center" justify="center" position="relative">
          <Text fontSize={{ base: 'xs', md: 'sm' }} textAlign="center" flex="1">
            <strong>Wrap up gifts</strong> the Radio City Rockettes&reg; swear by.{' '}
            <ChakraLink href="/shop" textDecoration="underline" fontWeight="700" _hover={{ opacity: 0.8 }}>Shop What&apos;s New</ChakraLink>
          </Text>
          <Flex gap={4} fontSize="xs" display={{ base: 'none', md: 'flex' }} position="absolute" right={0}>
            <ChakraLink href="/shop" _hover={{ opacity: 0.8 }}>Store Locator</ChakraLink>
            <ChakraLink href="/shop" _hover={{ opacity: 0.8 }}>Gift Cards</ChakraLink>
            <ChakraLink href="/shop" _hover={{ opacity: 0.8 }}>Get Help</ChakraLink>
            <ChakraLink href="/shop" _hover={{ opacity: 0.8 }}>USA</ChakraLink>
          </Flex>
        </Flex>
      </Box>

      <Box bg="#FEF3C7" color="#78350F" borderBottom="1px solid" borderColor="#FCD34D" px={{ base: 3, md: 6 }} py={2} role="note">
        <Text fontSize={{ base: 'xs', md: 'sm' }} textAlign="center" maxW="1400px" mx="auto">
          <strong>Demo project for learning.</strong> This is a student UI project — not the official lululemon store. Nothing here is for sale and no payments or personal data are collected.
        </Text>
      </Box>
    </>
  )
}
