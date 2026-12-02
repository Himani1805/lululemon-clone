import { Box, Flex, SimpleGrid, Text } from '@chakra-ui/react'
import React from 'react'
import { Link } from 'react-router-dom'
import { Footer_1 } from '../assets/statics/js/Footer/Footer_1.js'
import { Footer_2 } from '../assets/statics/js/Footer/Footer_2.js'

export default function Footer() {
  return (
    <Box bg="white" color="black" py={10} px={{ base: 4, md: 6 }} borderTop="1px solid" borderColor="gray.200">
      <SimpleGrid columns={{ base: 2, sm: 2, md: 4 }} spacing={{ base: 8, md: 6 }} maxW="1400px" mx="auto">
        {Footer_1.map((section) => (
          <Box key={section.title}>
            <Text fontSize="sm" fontWeight="800" textTransform="uppercase" letterSpacing="0.05em">{section.title}</Text>
            <Flex direction="column" gap={2} mt={3}>
              {section.links.map((link) => (
                <Link key={link} to="/shop" style={{ fontSize: 'sm', color: '#374151' }}>{link}</Link>
              ))}
            </Flex>
          </Box>
        ))}
      </SimpleGrid>

      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8} maxW="1400px" mx="auto" mt={10} pt={8} borderTop="1px solid" borderColor="gray.100">
        {Footer_2.map((el, idx) => (
          <Box key={idx}>
            <Flex direction="column" gap={2}>
              {el.links.map((link) => (
                <Link key={link} to="/shop" style={{ fontSize: 'sm', fontWeight: '700', color: '#111827' }}>{link}</Link>
              ))}
            </Flex>
          </Box>
        ))}
      </SimpleGrid>

      <Text mt={10} textAlign="center" fontSize="xs" color="gray.500">© 2025 lululemon-clone — Demo project for learning. Not affiliated with lululemon.</Text>
    </Box>
  )
}
