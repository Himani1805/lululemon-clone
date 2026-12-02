import { Box, Button, Flex, Heading, Text } from '@chakra-ui/react'
import React from 'react'
import { Link } from 'react-router-dom'

const TRUST = [
  { title: 'Free shipping', sub: 'On orders over $75' },
  { title: '90-day sweat test', sub: 'Love it or return it' },
  { title: 'Free returns', sub: 'Within 30 days' },
]

export default function Hero() {
  return (
    <Box bg="#F7F5F2" borderBottom="1px solid" borderColor="gray.200">
      <Flex
        maxW="1400px"
        mx="auto"
        px={{ base: 4, md: 8, lg: 12 }}
        py={{ base: 8, md: 14 }}
        direction={{ base: 'column', lg: 'row' }}
        gap={{ base: 6, lg: 10 }}
        align={{ base: 'stretch', lg: 'center' }}
      >
        <Box flex="1" maxW={{ base: '100%', lg: '560px' }}>
          <Text fontSize="xs" fontWeight="800" letterSpacing="0.18em" color="gray.600" textTransform="uppercase">New season · Gifts</Text>
          <Heading mt={3} fontSize={{ base: '34px', sm: '42px', md: '56px' }} lineHeight="1.18" fontWeight="800">
            Move like sweat, feel like everything else.
          </Heading>
          <Text mt={4} fontSize={{ base: 'sm', md: 'lg' }} color="gray.700" lineHeight="1.6">
            Wunder Train, Wunder Puff and our most-loved accessories — built for the way you train, sized for the way you live.
          </Text>
          <Flex gap={3} mt={6} flexWrap="wrap">
            <Link to="/shop"><Button size="lg" h="52px" px={8} bg="black" color="white" _hover={{ bg: 'gray.800' }} borderRadius="full" fontWeight="700">Shop women</Button></Link>
            <Link to="/shop"><Button size="lg" h="52px" px={8} bg="white" color="black" border="1px solid black" _hover={{ bg: 'black', color: 'white' }} borderRadius="full" fontWeight="700">Shop gifts</Button></Link>
          </Flex>
        </Box>

        <Box flex="1" position="relative" borderRadius="18px" overflow="hidden" minH={{ base: '280px', lg: '420px' }} bg="white" border="1px solid" borderColor="gray.200">
          <img
            src="/images/MediaAction_D_Leggings.webp"
            alt="Wunder Train leggings in maroon"
            style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }}
          />
          <Box position="absolute" bottom="12px" left="12px" right="12px" bg="white" borderRadius="12px" p={4} display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={3} boxShadow="md">
            <Box>
              <Text fontWeight="800" fontSize="sm">The Wunder lineup.</Text>
              <Text color="gray.600" fontSize="xs">From $98 · ★ 4.8 loved worldwide</Text>
            </Box>
            <Link to="/shop"><Button size="sm" bg="black" color="white" borderRadius="full" px={5}>Shop now</Button></Link>
          </Box>
        </Box>
      </Flex>

      <Box maxW="1400px" mx="auto" px={{ base: 4, md: 8, lg: 12 }} pb={{ base: 6, md: 8 }}>
        <Flex gap={{ base: 4, md: 8 }} flexWrap="wrap" justify={{ base: 'flex-start', md: 'center' }}>
          {TRUST.map((t) => (
            <Box key={t.title} textAlign={{ base: 'left', md: 'center' }}>
              <Text fontWeight="800" fontSize="sm">{t.title}</Text>
              <Text color="gray.600" fontSize="xs">{t.sub}</Text>
            </Box>
          ))}
        </Flex>
      </Box>
    </Box>
  )
}
