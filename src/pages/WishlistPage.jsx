import { Box, Button, Flex, Heading, Image, Text } from '@chakra-ui/react'
import React from 'react'
import { Link } from 'react-router-dom'
import { useShop } from '../context/ShopContext'

export default function WishlistPage() {
  const { wishlist } = useShop()

  if (wishlist.length === 0) {
    return (
      <Box maxW="700px" mx="auto" px={4} py={20} textAlign="center">
        <Heading>Your wishlist is empty</Heading>
        <Text mt={3} color="gray.600">Tap ♡ on any product to save it here.</Text>
        <Link to="/shop"><Button mt={6} bg="black" color="white">Explore products</Button></Link>
      </Box>
    )
  }

  return (
    <Box maxW="900px" mx="auto" px={4} py={10}>
      <Heading>Wishlist ({wishlist.length})</Heading>
      <Flex direction="column" gap={4} mt={8}>
        {wishlist.map((item) => (
          <Flex key={item.id} gap={4} border="1px solid" borderColor="gray.200" borderRadius="12px" p={4} bg="white" align="center">
            <Image src={item.src} alt={item.name} w="90px" h="90px" objectFit="cover" borderRadius="8px" />
            <Box flex="1">
              <Text fontWeight="600">{item.name}</Text>
              <Text fontSize="sm" color="gray.600">{item.priceLabel}</Text>
            </Box>
            <Link to={`/product/${item.id}`}><Button size="sm" bg="black" color="white">View</Button></Link>
          </Flex>
        ))}
      </Flex>
    </Box>
  )
}
