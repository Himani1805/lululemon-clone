import { Box, Button, Flex, Heading, Image, Text } from '@chakra-ui/react'
import React from 'react'
import { Link } from 'react-router-dom'

const PRODUCTS = [
  { id: 'wunder-train', name: 'Wunder Train High-Rise Tight 25"', price: '$98 - $118', src: 'public\\images\\LW5CQDS_030699_1.webp' },
  { id: 'wunder-puff-vest', name: 'Wunder Puff 600-Down-Fill Cropped Vest"', price: '$248', src: 'public\\images\\LW4BWQS_031382_1.webp' },
  { id: 'smoothcover-tight', name: 'Wunder Under SmoothCover High-Rise Tight 25"', price: '$98', src: 'public\\images\\LW5FELS_066827_1.webp' },
  { id: 'puff-long-jacket', name: 'Wunder Puff 600-Down-Fill Long Jacket', price: '$398', src: 'public\\images\\LW4CAGS_067243_1.webp' },
  { id: 'alpaca-cardigan', name: 'Alpaca Wool-Blend Shawl-Collar Cardigan', price: '$188', src: 'public\\images\\LW3HZNS_067531_1.webp' },
  { id: 'scuba-jogger', name: 'Scuba Mid-Rise Oversized Jogger Regular', price: '$118', src: 'public\\images\\LW5GPAS_011547_1.webp' },
  { id: 'scuba-hoodie', name: 'Scuba Full-Zip Hoodie', price: '$118', src: 'public\\images\\LW4CGVS_0001_1.webp' },
  { id: 'cashmere-sweater', name: 'Cashmere Slim-Fit Crewneck Sweater', price: '$198', src: 'public\\images\\LW3HZQS_017314_1.webp' },
]

export default function Section_2() {
  return (
    <Box textAlign="center" padding="50px">
      <Heading fontWeight="bolder" fontSize="56px">The Wunder lineup.</Heading>
      <Flex flexWrap="wrap" gap="20px" mx="auto" textAlign="left" padding="50px" justifyContent="center">
        {PRODUCTS.map((p) => (
          <Box key={p.id} width={{ base: '45%', md: '20%' }} flexShrink={0}>
            <Link to={`/product/${p.id}`}>
              <Image src={p.src} alt={p.name} w="100%" h="auto" />
              <Flex justifyContent="space-between" mt={2} gap={2}>
                <Text fontSize="sm">{p.name}</Text>
                <Text fontSize="sm" fontWeight="bold" whiteSpace="nowrap">{p.price}</Text>
              </Flex>
            </Link>
          </Box>
        ))}
      </Flex>
      <Link to="/shop">
        <Button backgroundColor="white" color="black" border="1px solid black" width="150px" padding="25px 100px" fontWeight="650" _hover={{ bg: 'black', color: 'white' }}>SHOP WHAT'S NEW</Button>
      </Link>
    </Box>
  )
}
