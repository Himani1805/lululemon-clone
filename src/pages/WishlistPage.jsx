import { Box, Button, Flex, Heading, Image, Text } from '@chakra-ui/react'
import React from 'react'
import { Link } from 'react-router-dom'
import { useShop } from '../context/ShopContext'

export default function WishlistPage() {
  const { wishlist, toggleWishlist } = useShop()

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
    <Box maxW="900px" mx="auto" px={{ base: 4, md: 6 }} py={{ base: 6, md: 10 }}>
      <Heading fontSize={{ base: '2xl', md: '3xl' }}>Wishlist ({wishlist.length})</Heading>
      <Flex direction="column" gap={4} mt={8}>
        {wishlist.map((item) => (
          <Flex key={item.id} direction={{ base: 'column', sm: 'row' }} gap={4} border="1px solid" borderColor="gray.200" borderRadius="12px" p={4} bg="white" align={{ base: 'flex-start', sm: 'center' }}>
            <Image src={item.src} alt={item.name} w={{ base: '100%', sm: '90px' }} h={{ base: '180px', sm: '90px' }} objectFit="cover" borderRadius="8px" />
            <Box flex="1" w="100%">
              <Text fontWeight="600" fontSize={{ base: 'sm', md: 'md' }}>{item.name}</Text>
              <Text fontSize="sm" color="gray.600">{item.priceLabel}</Text>
              <Button mt={2} size="xs" variant="ghost" colorScheme="red" onClick={() => toggleWishlist({ id: item.id })}>Remove</Button>
            </Box>
            <Link to={`/product/${item.id}`}><Button size="sm" bg="black" color="white" w={{ base: '100%', sm: 'auto' }}>View</Button></Link>
          </Flex>
        ))}
      </Flex>
    </Box>
  )
}
