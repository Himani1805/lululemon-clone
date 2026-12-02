import { Box, Button, Flex, Heading, HStack, Image, Text } from '@chakra-ui/react'
import React from 'react'
import { Link } from 'react-router-dom'

export default function Section_4() {
  return (
    <Box px={{ base: 4, md: 8, lg: 12 }} py={{ base: 10, md: 12 }} maxW="1400px" mx="auto" data-scroll>
      <Box borderRadius="20px" overflow="hidden" border="1px solid" borderColor="gray.100">
        <Image src="/images/Med_MediaAction_D_Mens.webp" alt="Men's collection" w="100%" aspectRatio={{ base: '4/3', md: '21/9' }} objectFit="cover" loading="lazy" decoding="async" />
      </Box>

      <Box mt={{ base: 8, md: 10 }} textAlign="center" maxW="800px" mx="auto">
        <Heading fontSize={{ base: '26px', md: '32px' }} fontWeight="800" lineHeight="1.25">Gifts that walk the walk.</Heading>
        <Text mt={3} color="gray.700" lineHeight="1.65">The shockingly comfortable ABC Pant will not-so-shockingly become their favourite.</Text>
        <HStack spacing={3} justify="center" mt={6} flexWrap="wrap">
          <Link to="/shop"><Button w={{ base: '100%', sm: '170px' }} h="50px" bg="white" color="black" border="1px solid black" fontWeight="700" fontSize="sm" borderRadius="full" _hover={{ bg: 'black', color: 'white' }}>SHOP MEN'S</Button></Link>
          <Link to="/shop"><Button w={{ base: '100%', sm: '200px' }} h="50px" bg="black" color="white" fontWeight="700" fontSize="sm" borderRadius="full" _hover={{ bg: 'gray.800' }}>SHOP ABC PANTS</Button></Link>
        </HStack>
      </Box>

      <Flex direction={{ base: 'column', md: 'row' }} justify="space-between" align={{ base: 'stretch', md: 'center' }} gap={5} mt={{ base: 10, md: 12 }} p={{ base: 6, md: 8 }} border="1px solid" borderColor="gray.200" borderRadius="16px" bg="#F7F5F2">
        <Heading fontSize={{ base: '26px', md: '34px' }} fontWeight="800" lineHeight="1.25" whiteSpace="nowrap">December 22</Heading>
        <Text textAlign={{ base: 'left', md: 'center' }} color="gray.700" flex="1" lineHeight="1.6">Order gifts by Dec. 22 at 12pm PST, get them by Dec. 24. *Exclusions apply.</Text>
        <Link to="/shop"><Button w={{ base: '100%', md: '230px' }} h="50px" bg="white" color="black" border="1px solid black" fontWeight="700" fontSize="sm" borderRadius="full" _hover={{ bg: 'black', color: 'white' }}>SHOP GIFTS FOR ALL</Button></Link>
      </Flex>
    </Box>
  )
}
