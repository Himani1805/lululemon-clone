import { Box, Button, Heading, Image, Text } from '@chakra-ui/react'
import React from 'react'
import { Link } from 'react-router-dom'

export default function Section_7() {
  return (
    <Box px={{ base: 4, md: 8, lg: 12 }} pb={{ base: 10, md: 14 }} maxW="1400px" mx="auto" data-scroll>
      <Box position="relative" borderRadius="20px" overflow="hidden" border="1px solid" borderColor="gray.100">
        <Image src="/images/BrandStatement_D.webp" alt="Brand statement" w="100%" h={{ base: '420px', sm: '460px', md: '520px' }} objectFit="cover" loading="lazy" decoding="async" />
        <Box position="absolute" top="50%" left="50%" transform="translate(-50%, -50%)" bg="white" p={{ base: 6, md: 10 }} borderRadius="16px" w={{ base: '92%', sm: '76%', md: '52%', lg: '44%' }} textAlign="center" boxShadow="xl">
          <Heading fontSize={{ base: '22px', md: '30px' }} fontWeight="800" lineHeight="1.3">You do the relaxing, we'll do the rushing.</Heading>
          <Text mt={3} fontSize={{ base: 'sm', md: 'md' }} color="gray.700" lineHeight="1.65">Order by Dec. 22 at 12pm PST, get it by Dec. 24. *Exclusions apply.</Text>
          <Link to="/shop"><Button mt={6} w={{ base: '100%', sm: '190px' }} h="50px" bg="black" color="white" fontWeight="700" fontSize="sm" borderRadius="full" _hover={{ bg: 'gray.800' }}>LEARN MORE</Button></Link>
        </Box>
      </Box>
    </Box>
  )
}
