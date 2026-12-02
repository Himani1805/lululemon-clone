import { Box, Button, Image, Text } from '@chakra-ui/react'
import React from 'react'

export default function Section_7() {
  return (
    <Box px={{ base: 4, md: 8, lg: 12 }} pb={{ base: 8, md: 12 }} maxW="1400px" mx="auto">
      <Box position="relative" borderRadius="16px" overflow="hidden">
        <Image src="/images/BrandStatement_D.webp" alt="Brand statement" w="100%" h={{ base: '340px', sm: '400px', md: '480px' }} objectFit="cover" />
        <Box position="absolute" top="50%" left="50%" transform="translate(-50%, -50%)" bg="white" p={{ base: 5, md: 10 }} borderRadius="12px" w={{ base: '92%', sm: '80%', md: '50%' }} textAlign="center" boxShadow="lg">
          <Text fontSize={{ base: 'lg', md: '2xl' }} fontWeight="800" lineHeight="1.3">You do the relaxing, we'll do the rushing.</Text>
          <Text mt={3} fontSize={{ base: 'sm', md: 'md' }} color="gray.700">Order gifts by Dec. 22 at 12pm PST, get them by Dec. 24. *Exclusions apply.</Text>
          <Button mt={6} w={{ base: '100%', sm: '180px' }} h="48px" bg="white" color="black" border="1px solid black" fontWeight="700" fontSize="sm" _hover={{ bg: 'black', color: 'white' }}>LEARN MORE</Button>
        </Box>
      </Box>
    </Box>
  )
}
