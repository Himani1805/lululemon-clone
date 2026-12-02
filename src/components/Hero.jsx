import { Box, Button, Flex, Heading, Text } from '@chakra-ui/react'
import React from 'react'
import { Link } from 'react-router-dom'

const TRUST = [
  'Free shipping over $75',
  '90-day sweat test',
  'Free returns in 30 days',
]

export default function Hero() {
  return (
    <Box bg="#FBFAF7" borderBottom="1px solid" borderColor="#ECE8E1">
      {/* Top hairline + max width container */}
      <Flex maxW="1400px" mx="auto" px={{ base: 5, md: 8, lg: 12 }} pt={{ base: 10, md: 16 }} pb={{ base: 12, md: 18 }} direction={{ base: 'column', lg: 'row' }} gap={{ base: 10, lg: 16 }} align={{ base: 'stretch', lg: 'center' }}>
        {/* Left — editorial copy */}
        <Box flex={{ base: 'unset', lg: '1.15' }} maxW={{ base: '100%', lg: '620px' }}>
          {/* Eyebrow with line */}
          <Flex align="center" gap={3}>
            <Box w="32px" h="1px" bg="#111827" />
            <Text fontSize="11px" fontWeight="800" letterSpacing="0.22em" color="#6B7280" textTransform="uppercase">New season · Gifts</Text>
          </Flex>

          <Heading mt={6} fontSize={{ base: '40px', sm: '52px', lg: '64px' }} lineHeight="1.08" fontWeight="800" letterSpacing="-0.035em">
            Move like sweat,
            <Box as="span" display="block" fontWeight="600" fontStyle="italic" letterSpacing="-0.02em">feel like everything</Box>
            <Box as="span" display="block">else.</Box>
          </Heading>

          <Text mt={6} maxW="520px" fontSize={{ base: '15px', md: '17px' }} color="#4B5563" lineHeight="1.7">
            Wunder Train, Wunder Puff and our most-loved accessories — built for the way you train, sized for the way you live.
          </Text>

          <Flex gap={4} mt={9} flexWrap="wrap" align="center">
            <Link to="/shop">
              <Button size="lg" h="56px" px={10} bg="#111827" color="white" borderRadius="full" fontWeight="700" fontSize="14px" _hover={{ bg: '#000', transform: 'translateY(-1px)' }} boxShadow="0 10px 28px rgba(17,24,39,0.22)">
                Shop women →
              </Button>
            </Link>
            <Link to="/shop" style={{ fontWeight: 700, fontSize: 14, textDecoration: 'underline', textUnderlineOffset: '6px' }}>
              Shop gifts
            </Link>
          </Flex>

          <Text mt={5} fontSize="12px" color="#9CA3AF" letterSpacing="0.02em">★ 4.8 · Loved by 100k+ members · Studio Points on every order</Text>
        </Box>

        {/* Right — image with premium card */}
        <Box flex={{ base: 'unset', lg: '1' }} position="relative">
          <Box borderRadius="28px" overflow="hidden" aspectRatio={{ base: '4/3.4', lg: '4/3.6' }} bg="#F1EDE6" border="1px solid" borderColor="#ECE8E1" boxShadow="0 28px 60px rgba(17,24,39,0.10)" position="relative">
            <img
              src="/images/MediaAction_D_Leggings.webp"
              alt="Wunder Train leggings in maroon"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            {/* Soft gradient for legibility without heavy overlay */}
            <Box position="absolute" inset={0} bg="linear-gradient(to top, rgba(255,255,255,0.0) 62%, rgba(0,0,0,0.04) 100%)" />
          </Box>

          {/* Floating product card — glassy premium */}
          <Box position="absolute" left={{ base: 4, md: 6 }} right={{ base: 4, md: 6 }} bottom={6} bg="rgba(255,255,255,0.94)" backdropFilter="blur(10px)" borderRadius="18px" p={5} display="flex" justifyContent="space-between" alignItems="center" gap={4} boxShadow="0 18px 40px rgba(17,24,39,0.14)" border="1px solid rgba(255,255,255,0.8)">
            <Box>
              <Text fontSize="11px" fontWeight="800" letterSpacing="0.14em" color="#6B7280" textTransform="uppercase">Most loved</Text>
              <Text fontWeight="800" fontSize="16px" mt={1} letterSpacing="-0.01em">The Wunder lineup.</Text>
              <Text color="#6B7280" fontSize="13px">From $98 · ★ 4.8</Text>
            </Box>
            <Link to="/shop">
              <Button size="md" h="46px" px={6} bg="#111827" color="white" borderRadius="full" fontWeight="700" flexShrink={0}>Shop now</Button>
            </Link>
          </Box>

          {/* Price tag pill — top right */}
          <Box position="absolute" top={5} right={5} bg="white" borderRadius="full" px={4} py={2} fontSize="12px" fontWeight="800" boxShadow="md">
            $98 – $118
          </Box>
        </Box>
      </Flex>

      {/* Trust strip — quiet, divided */}
      <Box borderTop="1px solid" borderColor="#ECE8E1" bg="#FFFFFF">
        <Flex maxW="1400px" mx="auto" px={{ base: 5, md: 8, lg: 12 }} py={6} justify={{ base: 'center', md: 'space-between' }} gap={6} flexWrap="wrap" align="center">
          {TRUST.map((t, i) => (
            <Flex key={t} align="center" gap={6}>
              <Text fontSize="12px" fontWeight="700" letterSpacing="0.08em" textTransform="uppercase" color="#374151" textAlign="center">{t}</Text>
              {i < TRUST.length - 1 && <Box display={{ base: 'none', md: 'block' }} w="1px" h="18px" bg="#E5E7EB" />}
            </Flex>
          ))}
        </Flex>
      </Box>
    </Box>
  )
}
