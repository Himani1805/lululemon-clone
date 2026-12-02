import { Box, Button, Heading, Image, Text } from '@chakra-ui/react'
import React from 'react'

export default function Section_7() {
  return (
    <Box padding={"30px"} textAlign={"center"} position="relative" width="100%" height="500px" overflow="hidden">
        <Image src='public\images\BrandStatement_D.webp' alt="Overlay Example"
        objectFit="cover"
        width="100%"
        height="100%"/>
        <Box         
          position={"absolute"}
          top={"50%"}
          left={"50%"}
          transform={"translate(-50%, -50%)"}
          textAlign={"center"}
          backgroundColor={"white"} /* Transparent background */
          padding={"4rem"}
          color={"black"}
          width={{ base: "90%", md: "50%" }} /* Responsive width */
        > 
          <Text fontSize="2xl" fontWeight="bold" mb="4">You do the relaxing, we’ll do the rushing.</Text>
          <Text fontSize="lg" mb="6">Order gifts by Dec. 22 at 12pm PST, get them by Dec. 24. *Exclusions apply.</Text>
          <Button backgroundColor={"white"} color={"black"} border={"1px solid black"} width={"170px"} padding={"26px 50px"} fontWeight={"650"}  _hover={{bg:"black",color:"white"}}>LEARN MORE</Button> 
        </Box>
    </Box>
  )
}


