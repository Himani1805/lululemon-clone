import { Box, Flex, Heading, Image, SimpleGrid, Text } from '@chakra-ui/react'
import React from 'react'
import { Link } from 'react-router-dom'

const WOMEN = [
  { label: 'Hoodies & Sweatshirts', src: '/images/ShopCategories_W_Hoodies.webp' },
  { label: 'Pants', src: '/images/ShopCategories_W_Pants.webp' },
  { label: 'Shirts', src: '/images/ShopCategories_W_Shirts.webp' },
  { label: 'Shoes', src: '/images/ShopCategories_W_Shoes.webp' },
  { label: 'Bags', src: '/images/ShopCategories_W_Bags.webp' },
  { label: 'Coats & Jackets', src: '/images/ShopCategories_W_CoatsJackets.webp' },
]

const MEN = [
  { label: 'Hoodies & Sweatshirts', src: '/images/ShopCategories_M_Hoodies.webp' },
  { label: 'Pants', src: '/images/ShopCategories_M_Pants.webp' },
  { label: 'Shirts', src: '/images/ShopCategories_M_Shirts.webp' },
  { label: 'Shoes', src: '/images/ShopCategories_M_Shoes.webp' },
  { label: 'Bags', src: '/images/ShopCategories_M_Bags.webp' },
  { label: 'Coats & Jackets', src: '/images/ShopCategories_M_CoatsJackets.webp' },
]

function Row({ title, items }) {
  return (
    <Box mt={6}>
      <Flex gap={6} mb={4} align="center">
        <Text fontSize="sm" fontWeight="800">{title}</Text>
        <Box flex="1" h="1px" bg="black" opacity={0.15} />
      </Flex>
      <SimpleGrid columns={{ base: 2, sm: 3, lg: 6 }} spacing={{ base: 3, md: 4 }}>
        {items.map((item) => (
          <Link key={item.label} to="/shop">
            <Box textAlign="center">
              <Box borderRadius="12px" overflow="hidden" bg="#F7F5F2" border="1px solid" borderColor="gray.100">
                <Image src={item.src} alt={item.label} w="100%" aspectRatio="1/1" objectFit="cover" />
              </Box>
              <Text mt={2} fontSize="xs" fontWeight="600">{item.label}</Text>
            </Box>
          </Link>
        ))}
      </SimpleGrid>
    </Box>
  )
}

export default function Section_3() {
  return (
    <Box px={{ base: 4, md: 8, lg: 12 }} py={{ base: 6, md: 10 }} maxW="1400px" mx="auto">
      <Heading fontSize={{ base: '22px', md: '32px' }} fontWeight="800">Shop popular categories.</Heading>
      <Row title="Women's" items={WOMEN} />
      <Row title="Men's" items={MEN} />
    </Box>
  )
}
