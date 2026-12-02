import { Box, Button, Heading, Image, SimpleGrid, Text } from '@chakra-ui/react'
import React from 'react'
import { Link } from 'react-router-dom'

export default function Section_5() {
  return (
    <Box px={{ base: 4, md: 8, lg: 12 }} py={{ base: 10, md: 14 }} maxW="1400px" mx="auto" data-scroll>
      <Box textAlign="center" maxW="720px" mx="auto">
        <Text fontSize="xs" fontWeight="800" letterSpacing="0.18em" textTransform="uppercase" color="gray.500">Gift guide</Text>
        <Heading mt={3} fontSize={{ base: '26px', md: '36px' }} fontWeight="800" lineHeight="1.3">Our favourite gifts for your favourite people.</Heading>
      </Box>

      <SimpleGrid columns={{ base: 1, md: 2 }} columnGap={{ base: '0', md: '32px' }} rowGap={{ base: '40px', md: '32px' }} mt={{ base: 8, md: 10 }}>
        <Box>
          <Box borderRadius="18px" overflow="hidden" bg="gray.50" border="1px solid" borderColor="gray.100">
            <Image src="/images/MediaAction_D_GiftsForHer.webp" alt="Gifts for her" w="100%" aspectRatio="16/11" objectFit="cover" loading="lazy" decoding="async" />
          </Box>
          <Heading mt={6} fontSize={{ base: '21px', md: '24px' }} fontWeight="800" lineHeight="1.3">Gifts they'll love to live in.</Heading>
          <Text mt={2.5} color="gray.700" fontSize={{ base: 'sm', md: 'md' }} lineHeight="1.65">If feeling really, really comfortable is on their Wish List, wrap up Groove Pant's iconic softness.</Text>
          <Link to="/shop"><Button mt={5} w={{ base: '100%', sm: '230px' }} h="50px" bg="white" color="black" border="1px solid black" fontWeight="700" fontSize="sm" borderRadius="full" _hover={{ bg: 'black', color: 'white' }}>SHOP GIFTS FOR HER</Button></Link>
        </Box>
        <Box>
          <Box borderRadius="18px" overflow="hidden" bg="gray.50" border="1px solid" borderColor="gray.100">
            <Image src="/images/MediaAction_D_GiftsForHim.webp" alt="Gifts for him" w="100%" aspectRatio="16/11" objectFit="cover" loading="lazy" decoding="async" />
          </Box>
          <Heading mt={6} fontSize={{ base: '21px', md: '24px' }} fontWeight="800" lineHeight="1.3">Time to retire the flannel PJs.</Heading>
          <Text mt={2.5} color="gray.700" fontSize={{ base: 'sm', md: 'md' }} lineHeight="1.65">Naturally breathable, fleecy Steady State gifts level up their festive looks — without ever compromising comfort.</Text>
          <Link to="/shop"><Button mt={5} w={{ base: '100%', sm: '230px' }} h="50px" bg="white" color="black" border="1px solid black" fontWeight="700" fontSize="sm" borderRadius="full" _hover={{ bg: 'black', color: 'white' }}>SHOP GIFTS FOR HIM</Button></Link>
        </Box>
      </SimpleGrid>
    </Box>
  )
}
