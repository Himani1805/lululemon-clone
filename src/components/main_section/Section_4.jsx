import { Box, Button, Flex, Heading, HStack, Image, Text } from '@chakra-ui/react'
import React from 'react'

export default function Section_4() {
  return (
    <Flex flexDirection={"column"} gap={"20px"}>
        <Box>
            <Image src='public\images\Med_MediaAction_D_Mens.webp' />
        </Box>
        <Box lineHeight={"50px"}>
            <Heading fontSize={"26px"} fontWeight={"bold"}>Gifts that walk the walk.</Heading>
            <Text>The shockingly comfortable ABC Pant will not-so-shockingly become their favourite.</Text>
            <HStack spacing={"4"}>
              <Button backgroundColor={"white"} color={"black"} border={"1px solid black"} width={"125px"} padding={"26px 50px"} fontWeight={"650"}  _hover={{bg:"black",color:"white"}}>{"SHOP MEN'S"}</Button>
              <Button backgroundColor={"black"} color={"white"} border={"1px solid black"} width={"170px"} padding={"26px 50px"} fontWeight={"650"}  _hover={{bg:"gray",color:"white"}}>{"SHOP ABC PANTS"}</Button>            
            </HStack>
        </Box>
        <Flex justifyContent={"space-around"} padding={"50px 200px"} textAlign={"center"}>
            <Heading fontSize={"32px"} fontWeight={"bolder"}>December 22</Heading>
            <Text textAlign={"left"}>Order gifts by Dec. 22 at 12pm PST, get them by Dec. 24.<br/> *Exclusions apply.</Text>
            <Button backgroundColor={"white"} color={"black"} border={"1px solid black"} width={"170px"} padding={"25px 100px"} fontWeight={"650"}  _hover={{bg:"black",color:"white"}}>{"SHOP GIFTS FOR ALL"}</Button>
        </Flex>  
    </Flex>
  )
}
