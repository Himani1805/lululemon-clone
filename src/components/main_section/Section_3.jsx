import { Box, Flex, Heading, Image, SimpleGrid, Text } from '@chakra-ui/react'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const DATA = {
  Women: [
    { label: 'Hoodies & Sweatshirts', src: '/images/ShopCategories_W_Hoodies.webp' },
    { label: 'Pants', src: '/images/ShopCategories_W_Pants.webp' },
    { label: 'Shirts', src: '/images/ShopCategories_W_Shirts.webp' },
    { label: 'Shoes', src: '/images/ShopCategories_W_Shoes.webp' },
    { label: 'Bags', src: '/images/ShopCategories_W_Bags.webp' },
    { label: 'Coats & Jackets', src: '/images/ShopCategories_W_CoatsJackets.webp' },
  ],
  Men: [
    { label: 'Hoodies & Sweatshirts', src: '/images/ShopCategories_M_Hoodies.webp' },
    { label: 'Pants', src: '/images/ShopCategories_M_Pants.webp' },
    { label: 'Shirts', src: '/images/ShopCategories_M_Shirts.webp' },
    { label: 'Shoes', src: '/images/ShopCategories_M_Shoes.webp' },
    { label: 'Bags', src: '/images/ShopCategories_M_Bags.webp' },
    { label: 'Coats & Jackets', src: '/images/ShopCategories_M_CoatsJackets.webp' },
  ],
}

export default function Section_3() {
  const [tab, setTab] = useState('Women')
  const items = DATA[tab]

  return (
    <Box px={{ base: 4, md: 8, lg: 12 }} py={{ base: 10, md: 12 }} maxW="1400px" mx="auto" data-scroll>
      <Flex direction={{ base: 'column', sm: 'row' }} justify="space-between" align={{ base: 'flex-start', sm: 'center' }} gap={4}>
        <Heading fontSize={{ base: '26px', md: '34px' }} fontWeight="800" lineHeight="1.25">Shop popular categories.</Heading>
        <Flex gap={2} bg="gray.100" p={1} borderRadius="full">
          {Object.keys(DATA).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                padding: '8px 20px',
                borderRadius: 999,
                fontWeight: 800,
                fontSize: 13,
                background: tab === t ? '#111827' : 'transparent',
                color: tab === t ? '#fff' : '#111827',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              {t}'s
            </button>
          ))}
        </Flex>
      </Flex>

      <SimpleGrid columns={{ base: 2, sm: 3, lg: 6 }} columnGap={{ base: '12px', md: '18px' }} rowGap={{ base: '24px', md: '32px' }} mt={{ base: 6, md: 8 }}>
        {items.map((item) => (
          <Link key={item.label} to="/shop">
            <Box textAlign="center">
              <Box borderRadius="16px" overflow="hidden" bg="#F7F5F2" border="1px solid" borderColor="gray.100" _hover={{ shadow: 'md', transform: 'translateY(-2px)' }} transition="all 0.2s">
                <Image src={item.src} alt={item.label} w="100%" aspectRatio="1/1" objectFit="cover" loading="lazy" decoding="async" />
              </Box>
              <Text mt={2.5} fontSize="xs" fontWeight="700">{item.label}</Text>
            </Box>
          </Link>
        ))}
      </SimpleGrid>
    </Box>
  )
}
