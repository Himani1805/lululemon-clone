import { Button, Flex, Heading, Box, Image, Text } from '@chakra-ui/react'
import React from 'react'

export default function Section_5() {
  return (
    <Box margin={"50px"}>
        <Box textAlign={"center"}>        
            <Heading fontSize={"33px"} fontWeight={"bolder"}>Our favourite gifts for your favourite people.</Heading>
        </Box>
        <Flex padding={"50px"} gap={"20px"}>
          <Box>
              <Image src='public\images\MediaAction_D_GiftsForHer.webp' width={"800px"}/>
              <Flex flexDirection={"column"} gap={"13px"} paddingTop={"18px"}>
                <Heading fontWeight={"bold"} fontSize={"26px"}>Gifts they’ll love to live in.</Heading>
                <Text>If feeling really, really comfortable is on their Wish List, wrap up Groove Pant’s iconic softness.</Text>
                <Button backgroundColor={"white"} color={"black"} border={"1px solid black"} width={"195px"} padding={"26px 50px"} fontWeight={"650"}  _hover={{bg:"black",color:"white"}}>{"SHOP GIFTS FOR HER"}</Button>              
              </Flex>
          </Box>
          <Box>
              <Image src='public\images\MediaAction_D_GiftsForHim.webp' width={"800px"}/>
              <Flex flexDirection={"column"} gap={"13px"} paddingTop={"18px"}>
                <Heading fontWeight={"bold"} fontSize={"26px"}>Time to retire the flannel PJs.</Heading>
                <Text>Naturally breathable, fleecy Steady State gifts level up their festive looks—without ever compromising comfort.</Text>
                <Button backgroundColor={"white"} color={"black"} border={"1px solid black"} width={"195px"} padding={"26px 50px"} fontWeight={"650"}  _hover={{bg:"black",color:"white"}}>{"SHOP GIFTS FOR HIM"}</Button>
              </Flex>
          </Box>
        </Flex>
    </Box>
  )
}
