import { Box, Flex, Heading, SimpleGrid, Text } from '@chakra-ui/react'
import React from 'react'
import { Link } from 'react-router-dom'
import { Footer_1 } from '../assets/statics/js/Footer/Footer_1.js'
import { Footer_2 } from '../assets/statics/js/Footer/Footer_2.js'

export default function Footer() {
  return (
    <Box bg="#111827" color="white" pt={14} pb={8} px={{ base: 4, md: 6 }}>
      <Box maxW="1400px" mx="auto">
        <Heading fontSize="22px" fontWeight="800" lineHeight="1.3">About this project</Heading>
        <Text mt={2} color="gray.300" fontSize="sm" maxW="720px" lineHeight="1.7">
          A front-end learning project built with React, Vite and Chakra UI by Himani Sharma. It recreates a shopping UI for practice only — there is no real store, no sign-up and no checkout.
        </Text>
        <a href="https://github.com/Himani1805/lululemon-clone" target="_blank" rel="noreferrer" style={{ display: 'inline-block', marginTop: 12, fontSize: 14, fontWeight: 700, textDecoration: 'underline' }}>
          View source on GitHub
        </a>
      </Box>

      <SimpleGrid columns={{ base: 2, md: 4 }} spacing={{ base: 8, md: 6 }} maxW="1400px" mx="auto" mt={12}>
        {Footer_1.map((section) => (
          <Box key={section.title}>
            <Text fontSize="sm" fontWeight="800" textTransform="uppercase" letterSpacing="0.06em">{section.title}</Text>
            <Flex direction="column" gap={2.5} mt={3}>
              {section.links.map((link) => <Link key={link} to="/shop" style={{ fontSize: 'sm', color: '#d1d5db' }}>{link}</Link>)}
            </Flex>
          </Box>
        ))}
      </SimpleGrid>

      <Flex direction={{ base: 'column', md: 'row' }} justify="space-between" gap={3} maxW="1400px" mx="auto" mt={10} pt={6} borderTop="1px solid" borderColor="whiteAlpha.200" fontSize="xs" color="gray.400">
        <Text>© 2026 lululemon clone — student demo project. Not affiliated with, endorsed by or connected to lululemon athletica inc. Product names and images belong to their owners.</Text>
        <Flex gap={4} flexWrap="wrap">
          {Footer_2[2]?.links.map((l) => <Link key={l} to="/shop">{l}</Link>)}
        </Flex>
      </Flex>
    </Box>
  )
}
