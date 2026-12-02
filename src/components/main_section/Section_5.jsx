import { Box, Button, Heading, Image, SimpleGrid, Text } from '@chakra-ui/react'
import React from 'react'
import { Link } from 'react-router-dom'

export default function Section_5() {
  return (
    <Box px={{ base: 4, md: 8, lg: 12 }} py={{ base: 8, md: 12 }} maxW="1400px" mx="auto">
      <Heading fontSize={{ base: '22px', md: '32px' }} fontWeight="800" textAlign="center">Our favourite gifts for your favourite people.</Heading>

      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={{ base: 8, md: 6 }} mt={{ base: 6, md: 8 }}>
        <Box>
          <Box borderRadius="14px" overflow="hidden" bg="gray.50">
            <Image src="/images/MediaAction_D_GiftsForHer.webp" alt="Gifts for her" w="100%" aspectRatio="4/3" objectFit="cover" />
          </Box>
          <Heading mt={5} fontSize={{ base: '20px', md: '24px' }} fontWeight="700">Gifts they'll love to live in.</Heading>
          <Text mt={2} color="gray.700" fontSize={{ base: 'sm', md: 'md' }}>If feeling really, really comfortable is on their Wish List, wrap up Groove Pant's iconic softness.</Text>
          <Link to="/shop"><Button mt={4} w={{ base: '100%', sm: '220px' }} h="48px" bg="white" color="black" border="1px solid black" fontWeight="700" fontSize="sm" _hover={{ bg: 'black', color: 'white' }}>SHOP GIFTS FOR HER</Button></Link>
        </Box>
        <Box>
          <Box borderRadius="14px" overflow="hidden" bg="gray.50">
            <Image src="/images/MediaAction_D_GiftsForHim.webp" alt="Gifts for him" w="100%" aspectRatio="4/3" objectFit="cover" />
          </Box>
          <Heading mt={5} fontSize={{ base: '20px', md: '24px' }} fontWeight="700">Time to retire the flannel PJs.</Heading>
          <Text mt={2} color="gray.700" fontSize={{ base: 'sm', md: 'md' }}>Naturally breathable, fleecy Steady State gifts level up their festive looks — without ever compromising comfort.</Text>
          <Link to="/shop"><Button mt={4} w={{ base: '100%', sm: '220px' }} h="48px" bg="white" color="black" border="1px solid black" fontWeight="700" fontSize="sm" _hover={{ bg: 'black', color: 'white' }}>SHOP GIFTS FOR HIM</Button></Link>
        </Box>
      </SimpleGrid>
    </Box>
  )
}
