import { Flex, Image, Heading, Box, Text, Link } from '@chakra-ui/react'
import React from 'react'

export default function Section_3() {
  return (
    <Box padding={"30px"}>
        <Box>
            <Heading textAlign={"left"} fontSize={"32px"} fontWeight={"bolder"} padding={"20px 0px"}>Shop popular categories.</Heading>
            <Flex gap={"30px"} _hover={{textAlign:"red"}} >
                <Link fontSize="l" fontWeight="bold" color={"black"}display="inline-block">Women's </Link>
                <Link fontSize="l" fontWeight="bold" color={"black"} display="inline-block">Men's</Link>
            </Flex>
            <hr />
        </Box>
        <Flex gap={"20px"} textAlign={"center"} fontWeight={"500"} paddingTop={"20px"}>
            <Box>
                <Image src='public\images\ShopCategories_W_Hoodies.webp' />
                <Text>Hoodies & Sweatshirts</Text>
            </Box>
            <Box>
                <Image src='public\images\ShopCategories_W_Pants.webp' />
                <Text>Pants</Text>
            </Box>
            <Box>
                <Image src='public\images\ShopCategories_W_Shirts.webp' />
                <Text>Shirts</Text>
            </Box>
            <Box>
                <Image src='public\images\ShopCategories_W_Shoes.webp' />
                <Text>Shoes</Text>
            </Box>
            <Box>
                <Image src='public\images\ShopCategories_W_Bags.webp' />
                <Text>Bags</Text>
            </Box>
            <Box>
                <Image src='public\images\ShopCategories_W_CoatsJackets.webp' />
                <Text>Coats & Jackets</Text>
            </Box>
        </Flex>
        <Flex gap={"20px"} textAlign={"center"} fontWeight={"500"}>
            <Box>
                <Image src='public\images\ShopCategories_M_Hoodies.webp' />
                <Text>Hoodies & Sweatshirts</Text>
            </Box>
            <Box>
                <Image src='public\images\ShopCategories_M_Pants.webp' />
                <Text>Pants</Text>
            </Box>
            <Box>
                <Image src='public\images\ShopCategories_M_Shirts.webp' />
                <Text>Shirts</Text>
            </Box>
            <Box>
                <Image src='public\images\ShopCategories_M_Shoes.webp' />
                <Text>Shoes</Text>
            </Box>
            <Box>
                <Image src='public\images\ShopCategories_M_Bags.webp' />
                <Text>Bags</Text>
            </Box>
            <Box>
                <Image src='public\images\ShopCategories_M_CoatsJackets.webp' />
                <Text>Coats & Jackets</Text>
            </Box>
        </Flex> 
    </Box>
  )
}
