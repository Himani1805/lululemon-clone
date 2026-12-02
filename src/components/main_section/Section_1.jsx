import { Box, Button, Flex, Heading, Image, Text, SimpleGrid } from '@chakra-ui/react'
import React from 'react'
import { Link } from 'react-router-dom'

export default function Section_1() {
  return (
    <Box px={{ base: 4, md: 8, lg: 12 }} py={{ base: 6, md: 10 }} maxW="1400px" mx="auto">
      <Flex direction={{ base: 'column', md: 'row' }} justify="space-between" align={{ base: 'flex-start', md: 'center' }} gap={{ base: 3, md: 6 }} mb={{ base: 6, md: 8 }}>
        <Heading fontSize={{ base: '24px', sm: '28px', md: '36px' }} fontWeight="800" lineHeight="1.2">Cue the high kicks.</Heading>
        <Text fontSize={{ base: 'sm', md: 'md' }} color="gray.700" maxW={{ base: '100%', md: '400px' }} textAlign={{ base: 'left', md: 'right' }}>
          Just like the Radio City Rockettes®, these show-stopping gifts always give a spectacular performance.
        </Text>
      </Flex>

      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={{ base: 8, md: 6 }}>
        <Box>
          <Box borderRadius="14px" overflow="hidden" bg="gray.50">
            <Image src="/images/MediaAction_D_Leggings.webp" alt="Wunder Train leggings" w="100%" aspectRatio="3/4" objectFit="cover" />
          </Box>
          <Heading mt={5} fontSize={{ base: '22px', md: '28px' }} fontWeight="700" lineHeight="1.25">Run it again in Wunder Train.</Heading>
          <Text mt={2} color="gray.700" fontSize={{ base: 'sm', md: 'md' }}>If the Rockettes do over 200 kicks per show, imagine how many this sleek, supportive tight racks up in rehearsal.</Text>
          <Link to="/shop">
            <Button mt={4} w={{ base: '100%', sm: '180px' }} h="48px" bg="white" color="black" border="1px solid black" fontWeight="700" fontSize="sm" _hover={{ bg: 'black', color: 'white' }}>SHOP LEGGINGS</Button>
          </Link>
        </Box>
        <Box>
          <Box borderRadius="14px" overflow="hidden" bg="gray.50">
            <Image src="/images/MediaAction_D_CoatsJackets.webp" alt="Wunder Puff jacket" w="100%" aspectRatio="3/4" objectFit="cover" />
          </Box>
          <Heading mt={5} fontSize={{ base: '22px', md: '28px' }} fontWeight="700" lineHeight="1.25">Already warmed up in Wunder Puff.</Heading>
          <Text mt={2} color="gray.700" fontSize={{ base: 'sm', md: 'md' }}>This featherlight jacket locks in heat, so by the time the Rockettes reach the studio, they won’t miss a beat.</Text>
          <Link to="/shop">
            <Button mt={4} w={{ base: '100%', sm: '220px' }} h="48px" bg="white" color="black" border="1px solid black" fontWeight="700" fontSize="sm" _hover={{ bg: 'black', color: 'white' }}>SHOP COATS &amp; JACKETS</Button>
          </Link>
        </Box>
      </SimpleGrid>
    </Box>
  )
}
