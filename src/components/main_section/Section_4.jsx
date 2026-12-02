import { Box, Button, Flex, Heading, HStack, Image, Text } from '@chakra-ui/react'
import React from 'react'
import { Link } from 'react-router-dom'

export default function Section_4() {
  return (
    <Box px={{ base: 4, md: 8, lg: 12 }} py={{ base: 8, md: 12 }} maxW="1400px" mx="auto">
      <Box borderRadius="16px" overflow="hidden">
        <Image src="/images/Med_MediaAction_D_Mens.webp" alt="Men's collection" w="100%" aspectRatio={{ base: '4/5', sm: '3/2', md: '21/9' }} objectFit="cover" />
      </Box>
      <Box mt={{ base: 6, md: 8 }} textAlign="center" maxW="800px" mx="auto">
        <Heading fontSize={{ base: '22px', md: '28px' }} fontWeight="800">Gifts that walk the walk.</Heading>
        <Text mt={2} color="gray.700">The shockingly comfortable ABC Pant will not-so-shockingly become their favourite.</Text>
        <HStack spacing={3} justify="center" mt={5} flexWrap="wrap">
          <Link to="/shop"><Button w={{ base: '100%', sm: '160px' }} h="48px" bg="white" color="black" border="1px solid black" fontWeight="700" fontSize="sm" _hover={{ bg: 'black', color: 'white' }}>SHOP MEN'S</Button></Link>
          <Link to="/shop"><Button w={{ base: '100%', sm: '190px' }} h="48px" bg="black" color="white" border="1px solid black" fontWeight="700" fontSize="sm" _hover={{ bg: 'gray.800' }}>SHOP ABC PANTS</Button></Link>
        </HStack>
      </Box>

      <Flex direction={{ base: 'column', md: 'row' }} justify="space-between" align={{ base: 'stretch', md: 'center' }} gap={4} mt={{ base: 8, md: 12 }} p={{ base: 5, md: 8 }} border="1px solid" borderColor="gray.200" borderRadius="14px" bg="white">
        <Heading fontSize={{ base: '24px', md: '32px' }} fontWeight="800" whiteSpace="nowrap">December 22</Heading>
        <Text textAlign={{ base: 'left', md: 'center' }} color="gray.700" flex="1">Order gifts by Dec. 22 at 12pm PST, get them by Dec. 24. *Exclusions apply.</Text>
        <Link to="/shop"><Button w={{ base: '100%', md: '220px' }} h="48px" bg="white" color="black" border="1px solid black" fontWeight="700" fontSize="sm" _hover={{ bg: 'black', color: 'white' }}>SHOP GIFTS FOR ALL</Button></Link>
      </Flex>
    </Box>
  )
}
