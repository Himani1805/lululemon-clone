import { Box, Button, Heading, Image, SimpleGrid, Text } from '@chakra-ui/react'
import React from 'react'
import { Link } from 'react-router-dom'
import { PRODUCTS } from '../../data/products'

const GIFTS = PRODUCTS.filter((p) => p.section === 'One for them, make it two.')

export default function Section_6() {
  return (
    <Box px={{ base: 4, md: 8, lg: 12 }} py={{ base: 8, md: 12 }} maxW="1400px" mx="auto" textAlign="center">
      <Heading fontSize={{ base: '24px', md: '40px' }} fontWeight="800">One for them, make it two.</Heading>
      <Text mt={2} color="gray.600">Small gifts, big love — all under $50.</Text>

      <SimpleGrid columns={{ base: 2, sm: 2, md: 4 }} spacing={{ base: 4, md: 6 }} mt={{ base: 6, md: 8 }} textAlign="left">
        {GIFTS.map((p) => (
          <Link key={p.id} to={`/product/${p.id}`}>
            <Box>
              <Box borderRadius="12px" overflow="hidden" bg="#F7F5F2" border="1px solid" borderColor="gray.100">
                <Image src={p.src} alt={p.name} w="100%" aspectRatio="3/4" objectFit="cover" />
              </Box>
              <Text mt={2} fontSize="sm" fontWeight="600" noOfLines={2} minH="36px">{p.name}</Text>
              <Text fontSize="sm" color="gray.700">{p.priceLabel}</Text>
            </Box>
          </Link>
        ))}
      </SimpleGrid>

      <Link to="/shop">
        <Button mt={{ base: 8, md: 10 }} w={{ base: '100%', sm: '280px' }} h="50px" bg="white" color="black" border="1px solid black" fontWeight="700" fontSize="sm" _hover={{ bg: 'black', color: 'white' }}>SHOP GIFTS UNDER $50</Button>
      </Link>
    </Box>
  )
}
