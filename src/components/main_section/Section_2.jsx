import { Box, Button, Heading, SimpleGrid, Text } from '@chakra-ui/react'
import React from 'react'
import { Link } from 'react-router-dom'
import { PRODUCTS } from '../../data/products'
import ProductCard from '../ProductCard'

const LINEUP = PRODUCTS.filter((p) => p.section === 'The Wunder lineup.')

export default function Section_2() {
  return (
    <Box px={{ base: 4, md: 8, lg: 12 }} py={{ base: 10, md: 14 }} maxW="1400px" mx="auto" textAlign="center" data-scroll>
      <Text fontSize="xs" fontWeight="800" letterSpacing="0.18em" textTransform="uppercase" color="gray.500">Most loved</Text>
      <Heading mt={3} fontWeight="800" fontSize={{ base: '30px', sm: '38px', md: '48px' }} lineHeight="1.25">The Wunder lineup.</Heading>
      <Text mt={3} color="gray.600">Iconic leggings, loved by all.</Text>

      <SimpleGrid columns={{ base: 2, sm: 2, md: 4 }} columnGap={{ base: '14px', sm: '18px', md: '24px' }} rowGap={{ base: '28px', md: '40px' }} mt={{ base: 8, md: 10 }} textAlign="left">
        {LINEUP.map((p, i) => (
          <ProductCard key={p.id} product={p} lazy={i > 1} />
        ))}
      </SimpleGrid>

      <Link to="/shop">
        <Button mt={{ base: 10, md: 12 }} w={{ base: '100%', sm: '280px' }} h="52px" bg="white" color="black" border="1px solid black" fontWeight="700" fontSize="sm" borderRadius="full" _hover={{ bg: 'black', color: 'white' }}>SHOP WHAT'S NEW</Button>
      </Link>
    </Box>
  )
}
