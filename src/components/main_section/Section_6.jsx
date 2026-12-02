import { Box, Button, Heading, SimpleGrid, Text } from '@chakra-ui/react'
import React from 'react'
import { Link } from 'react-router-dom'
import { PRODUCTS } from '../../data/products'
import ProductCard from '../ProductCard'

const GIFTS = PRODUCTS.filter((p) => p.section === 'One for them, make it two.')

export default function Section_6() {
  return (
    <Box px={{ base: 4, md: 8, lg: 12 }} py={{ base: 10, md: 14 }} maxW="1400px" mx="auto" textAlign="center" data-scroll>
      <Text fontSize="xs" fontWeight="800" letterSpacing="0.18em" textTransform="uppercase" color="gray.500">Stocking stuffers</Text>
      <Heading mt={3} fontSize={{ base: '28px', md: '40px' }} fontWeight="800" lineHeight="1.25">One for them, make it two.</Heading>
      <Text mt={3} color="gray.600">Small gifts, big love — all under $50.</Text>

      <SimpleGrid columns={{ base: 2, sm: 2, md: 4 }} columnGap={{ base: '14px', sm: '18px', md: '24px' }} rowGap={{ base: '28px', md: '40px' }} mt={{ base: 8, md: 10 }} textAlign="left">
        {GIFTS.map((p, i) => (
          <ProductCard key={p.id} product={p} lazy={i > 1} />
        ))}
      </SimpleGrid>

      <Link to="/shop">
        <Button mt={{ base: 10, md: 12 }} w={{ base: '100%', sm: '300px' }} h="52px" bg="white" color="black" border="1px solid black" fontWeight="700" fontSize="sm" borderRadius="full" _hover={{ bg: 'black', color: 'white' }}>SHOP GIFTS UNDER $50</Button>
      </Link>
    </Box>
  )
}
