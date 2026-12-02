import { Box, Button, Flex, Heading, Image, Text, SimpleGrid } from '@chakra-ui/react'
import React from 'react'
import { Link } from 'react-router-dom'

export default function Section_1() {
  return (
    <Box px={{ base: 4, md: 8, lg: 12 }} pt={{ base: 10, md: 14 }} pb={{ base: 8, md: 12 }} maxW="1400px" mx="auto" data-scroll>
      <Flex direction={{ base: 'column', md: 'row' }} justify="space-between" align={{ base: 'flex-start', md: 'flex-end' }} gap={3} mb={{ base: 8, md: 10 }}>
        <Heading fontSize={{ base: '30px', sm: '34px', md: '42px' }} fontWeight="800" lineHeight="1.25" maxW="600px">
          Cue the high kicks.
        </Heading>
        <Text fontSize={{ base: 'sm', md: 'md' }} color="gray.700" maxW="420px" textAlign={{ base: 'left', md: 'right' }} lineHeight="1.65">
          Just like the Radio City Rockettes®, these show-stopping gifts always give a spectacular performance.
        </Text>
      </Flex>

      <SimpleGrid columns={{ base: 1, md: 2 }} columnGap={{ base: '0', md: '32px' }} rowGap={{ base: '40px', md: '32px' }}>
        <Box>
          <Box borderRadius="16px" overflow="hidden" bg="gray.50" border="1px solid" borderColor="gray.100">
            <Image src="/images/MediaAction_D_Leggings.webp" alt="Wunder Train leggings" w="100%" aspectRatio="4/3" objectFit="cover" />
          </Box>
          <Heading mt={6} fontSize={{ base: '22px', md: '26px' }} fontWeight="800" lineHeight="1.3">Run it again in Wunder Train.</Heading>
          <Text mt={2.5} color="gray.700" fontSize={{ base: 'sm', md: 'md' }} lineHeight="1.65">If the Rockettes do over 200 kicks per show, imagine how many this sleek, supportive tight racks up in rehearsal.</Text>
          <Link to="/shop"><Button mt={5} w={{ base: '100%', sm: '200px' }} h="50px" bg="white" color="black" border="1px solid black" fontWeight="700" fontSize="sm" borderRadius="full" _hover={{ bg: 'black', color: 'white' }}>SHOP LEGGINGS</Button></Link>
        </Box>
        <Box>
          <Box borderRadius="16px" overflow="hidden" bg="gray.50" border="1px solid" borderColor="gray.100">
            <Image src="/images/MediaAction_D_CoatsJackets.webp" alt="Wunder Puff jacket" w="100%" aspectRatio="4/3" objectFit="cover" loading="lazy" decoding="async" />
          </Box>
          <Heading mt={6} fontSize={{ base: '22px', md: '26px' }} fontWeight="800" lineHeight="1.3">Already warmed up in Wunder Puff.</Heading>
          <Text mt={2.5} color="gray.700" fontSize={{ base: 'sm', md: 'md' }} lineHeight="1.65">This featherlight jacket locks in heat, so by the time the Rockettes reach the studio, they won't miss a beat.</Text>
          <Link to="/shop"><Button mt={5} w={{ base: '100%', sm: '240px' }} h="50px" bg="white" color="black" border="1px solid black" fontWeight="700" fontSize="sm" borderRadius="full" _hover={{ bg: 'black', color: 'white' }}>SHOP COATS & JACKETS</Button></Link>
        </Box>
      </SimpleGrid>
    </Box>
  )
}
