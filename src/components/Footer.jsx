import React from 'react';
import { Footer_1 } from '/src/assets/statics/js/Footer/Footer_1.js';
import { Footer_2 } from '/src/assets/statics/js/Footer/Footer_2.js';

import { Box, Flex, VStack, Text, HStack } from '@chakra-ui/react';
import { Link } from 'react-router-dom';

  // const sections = [
  //   {
  //     title: "MY ACCOUNT",
  //     links: ["Membership Program", "Sign In", "Register", "Order Status", "Returns"],
  //   },
  //   {
  //     title: "HELP",
  //     links: [
  //       "Ordering",
  //       "Returns and Refunds",
  //       "Shipping and Delivery",
  //       "Payment",
  //       "Redeem Gift Cards",
  //       "Programs and Discounts",
  //       "Services",
  //       "Product and Sizing",
  //       "Stores",
  //        "Account"
  //     ],
  //   },
  //   {
  //     title: "ABOUT US",
  //     links: [
  //       "Our Business",
  //       "Media",
  //       "Investors",
  //       "Strategic Sales",
  //       "Affiliates and Creators",
  //       "Sweat Collective",
  //     ],
  //   },
  //   {
  //     title: "CONTACT US",
  //     links: ["Live Chat", "Contact Us"],
  //   },
  //   {
  //     title: "",
  //     links: ["EMAIL SIGN UP", "CAREERS","LULULEMON X FANATICS","LIKE NEW", "SUSTAINABILITY", "SOCIAL IMPACT", "DIVERSITY AND INCLUSION","LULULEMON APPS", "SITEMAP"],
  //   },
  //   {
  //     title: "",
  //     links: ["GIFT CARDS","STORE LOCATOR",
  //       "Accessibility Statement",
  //       "Privacy Policy",
  //       "Your Privacy Choices",
  //       "California Consumer Privacy Act (CCPA) Opt-Out Icon",
  //       "California Privacy Rights",
  //       "California Transparency Act",
  //     ],
  //   },
  //   {
  //     title: "Follow Us",
  //     links: ["Twitter", "Pinterest", "YouTube", "Facebook", "Instagram"],
  //   },
  // ];
export  const Footer = () => {
    return (
      <Box bg="white" color="black" py={8} px={4}>
        <Flex
          direction={{ base: "column", md: "row" }}
          justify="space-between"
          maxW="6xl"
          mx="auto"
          gap={8}
        >
          {Footer_1.map((section, idx) => (
            <VStack align="flex-start" key={idx} spacing={3}>
              <Text fontSize="lg" fontWeight="bold" textTransform="uppercase">
                {section.title}
              </Text>
              {section.links.map((link, index) => (
                <Link href="#" key={index} _hover={{ textDecoration: "underline" }}>
                  {link}
                </Link>
              ))}
            </VStack>
          ))}
        </Flex>
  
        <Flex
          direction={{ base: "column", md: "row" }}
          justify="space-between"
          maxW="6xl"
          mx="auto"
          gap={8}
        >
          {
            Footer_2.map((el,idx)=>{
              return <Box key={idx} spacing={3} align="flex-start">
                <Link to={el.title} fontSize="lg" fontWeight="bold" textTransform="uppercase">{el.title}</Link>
                {
                  el.links.map((e,i)=>{
                    return <Box key={i} fontWeight={idx==0?"bold":"normal"}>
                      <Link to={e} key={i} _hover={{ textDecoration: "underline" }}>{e}</Link>
                    </Box>
                  })
                }
              </Box>
            })
          } 


          {/* {Footer_2.map((section, idx) => (
            <HStack align="flex-start" key={idx} spacing={1} wrap="wrap">
              {section.links.map((link, index) => (
                <Link href="#" key={index} _hover={{ textDecoration: "underline" }}>
                  {link}
                </Link>
              ))}
            </HStack>
          ))} */}
        </Flex>
      </Box>
    );
  };
    
 

  
export default Footer;

