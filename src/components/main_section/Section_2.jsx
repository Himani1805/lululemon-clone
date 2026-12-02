import { Box, Button, Flex, Heading, Image, SimpleGrid, Text } from '@chakra-ui/react'
import React from 'react'
import { Link } from 'react-router-dom'
import { PRODUCTS } from '../../data/products'

const LINEUP = PRODUCTS.filter((p) => p.section === 'The Wunder lineup.')

export default function Section_2() {
  return (
    <Box px={{ base: 4, md: 8, lg: 12 }} py={{ base: 8, md: 12 }} maxW="1400px" mx="auto" textAlign="center">
      <Heading fontWeight="800" fontSize={{ base: '28px', sm: '36px', md: '48px' }}>The Wunder lineup.</Heading>
      <Text mt={2} color="gray.600">Iconic leggings, loved by all.</Text>

      <SimpleGrid columns={{ base: 2, sm: 2, md: 4 }} spacing={{ base: 4, md: 6 }} mt={{ base: 6, md: 8 }} textAlign="left">
        {LINEUP.map((p) => (
          <Link key={p.id} to={`/product/${p.id}`}>
            <Box bg="white" borderRadius="12px" overflow="hidden" border="1px solid" borderColor="gray.100" _hover={{ shadow: 'md', transform: 'translateY(-2px)' }} transition="all 0.2s">
              <Box bg="#F7F5F2" overflow="hidden">
                <Image src={p.src} alt={p.name} w="100%" aspectRatio="3/4" objectFit="cover" />
              </Box>
              <Box p={3}>
                <Text fontSize="sm" fontWeight="600" noOfLines={2} lineHeight="1.35" minH="36px">{p.name}</Text>
                <Text fontSize="sm" mt={1} color="gray.700">{p.priceLabel}</Text>
              </Box>
            </Box>
          </Link>
        ))}
      </SimpleGrid>

      <Link to="/shop">
        <Button mt={{ base: 8, md: 10 }} w={{ base: '100%', sm: '260px' }} h="50px" bg="white" color="black" border="1px solid black" fontWeight="700" fontSize="sm" _hover={{ bg: 'black', color: 'white' }}>SHOP WHAT'S NEW</Button>
      </Link>
    </Box>
  )
}
