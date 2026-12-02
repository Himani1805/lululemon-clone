import { Box, Button, Flex, Heading, Input, SimpleGrid, Text } from '@chakra-ui/react'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Footer_1 } from '../assets/statics/js/Footer/Footer_1.js'
import { Footer_2 } from '../assets/statics/js/Footer/Footer_2.js'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  const subscribe = (e) => {
    e.preventDefault()
    if (email.trim()) setDone(true)
  }

  return (
    <Box bg="#111827" color="white" pt={14} pb={8} px={{ base: 4, md: 6 }}>
      <Flex direction={{ base: 'column', md: 'row' }} justify="space-between" gap={8} maxW="1400px" mx="auto" align={{ base: 'stretch', md: 'center' }}>
        <Box maxW="520px">
          <Heading fontSize="26px" fontWeight="800" lineHeight="1.3">Get early access to drops, restocks & offers.</Heading>
          <Text mt={2} color="gray.300" fontSize="sm">Join the list. No spam, only good sweat.</Text>
        </Box>
        {done ? (
          <Box bg="white" color="black" p={5} borderRadius="14px" flex="1" maxW="520px"><Text fontWeight="800">You're in! 🎉</Text><Text fontSize="sm" color="gray.600">Check your inbox for a welcome gift.</Text></Box>
        ) : (
          <form onSubmit={subscribe} style={{ display: 'flex', gap: 8, flex: 1, maxWidth: 520 }}>
            <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" bg="white" color="black" h="50px" borderRadius="full" px={5} />
            <Button type="submit" bg="white" color="black" h="50px" borderRadius="full" px={7} fontWeight="800">Join</Button>
          </form>
        )}
      </Flex>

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
        <Text>© 2025 lululemon-clone — Demo project for learning. Not affiliated with lululemon.</Text>
        <Flex gap={4} flexWrap="wrap">
          {Footer_2[2]?.links.map((l) => <Link key={l} to="/shop">{l}</Link>)}
        </Flex>
      </Flex>
    </Box>
  )
}
