import {
  Box,
  Button,
  Container,
  Divider,
  Flex,
  Grid,
  HStack,
  Icon,
  IconButton,
  Link,
  Stack,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import React from "react";
import { Link as RouterLink } from "react-router-dom";
import {
  FaDribbble,
  FaFacebook,
  FaGithub,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";
import Sidenav from "./Sidenav";
import TopNav from "./TopNav";
import SideDrawer from "./SideDrawer";

const DashboardLayout = ({ title, children }) => {
  const { isOpen, onClose, onOpen } = useDisclosure();

  const footerSections = [
    {
      title: "Product",
      links: ["Overview", "Features", "Solutions", "Tutorials", "Pricing", "Releases"],
    },
    {
      title: "Company",
      links: ["About us", "Careers", "Press", "News", "Media kit", "Contact"],
    },
    {
      title: "Resources",
      links: ["Blog", "Newsletter", "Events", "Help centre", "Tutorials", "Support"],
    },
    {
      title: "Legal",
      links: ["Terms", "Privacy", "Cookies", "Licenses", "Settings", "Contact"],
    },
  ];

  const socialLinks = [
    { icon: FaTwitter, label: "Twitter" },
    { icon: FaLinkedin, label: "LinkedIn" },
    { icon: FaFacebook, label: "Facebook" },
    { icon: FaGithub, label: "GitHub" },
    { icon: FaDribbble, label: "Dribbble" },
  ];

  return (
    <Box minH="100vh" display="flex" flexDirection="column">
      <Flex flex="1">
        <Box
          display={{
            base: "none",
            lg: "flex",
          }}
        >
          <Sidenav />
        </Box>
        <SideDrawer isOpen={isOpen} onClose={onClose} />
        <Box flexGrow={1} display="flex" flexDirection="column">
          <TopNav title={title} onOpen={onOpen} />
          <Container
            flex="1"
            overflowX="hidden"
            overflowY="auto"
            mt="6"
            pb="6"
            maxW="70rem"
          >
            {children}
          </Container>
        </Box>
      </Flex>

      <Box as="footer" bg="p.black" py={{ base: "8", md: "10" }} px="4" mt="6" w="full">
        <Container maxW="70rem" px={{ base: 4, md: 6 }}>
          <Stack spacing="8">
            <Flex
              w="100%"
              direction={{ base: "column", md: "row" }}
              justify="space-between"
              align={{ base: "flex-start", md: "center" }}
              gap="6"
            >
              <Box maxW="600px">
                <Text color="white" fontWeight="bold" fontSize={{ base: "2xl", md: "3xl" }}>
                  Start your 30-day free trial
                </Text>
                <Text color="black.40" fontSize="lg" mt="2">
                  Join 10,000+ traders already growing their wealth with INVESTIFY.
                </Text>
              </Box>

              <HStack spacing="3">
                <Button
                  variant="outline"
                  color="white"
                  borderColor="black.80"
                  _hover={{ bg: "black.80", borderColor: "black.80" }}
                >
                  Learn more
                </Button>
                <Button>Get started</Button>
              </HStack>
            </Flex>

            <Divider borderColor="black.80" />

            <Grid
              templateColumns={{ base: "1fr", sm: "repeat(2, 1fr)", lg: "1.5fr repeat(4, 1fr)" }}
              gap={{ base: 8, lg: 10 }}
            >
              <Stack spacing="4" pr={{ lg: 6 }}>
                <HStack spacing="3">
                  <Box bg="white" boxSize="6" borderRadius="md" />
                  <Text color="white" fontWeight="semibold" fontSize="lg">
                    INVESTIFY
                  </Text>
                </HStack>
                <Text color="black.40" fontSize="md">
                  Analyze Market Moves, Make Smart Trades, and Turn Them into Wealth.
                </Text>
              </Stack>

              {footerSections.map((section) => (
                <Stack spacing="3" key={section.title}>
                  <Text color="black.20" fontWeight="medium">
                    {section.title}
                  </Text>
                  {section.links.map((item) => (
                    <Link key={item} href="#" color="black.40" _hover={{ color: "white" }}>
                      {item}
                    </Link>
                  ))}
                </Stack>
              ))}
            </Grid>

            <Divider borderColor="black.80" />

            <Flex
              direction={{ base: "column", md: "row" }}
              justify="space-between"
              align={{ base: "flex-start", md: "center" }}
              gap="4"
            >
              <Text color="black.40" fontSize="sm">
                © {new Date().getFullYear()} INVESTIFY. All rights reserved.
              </Text>

              <HStack spacing="2">
                {socialLinks.map((social) => (
                  <IconButton
                    key={social.label}
                    aria-label={social.label}
                    icon={<Icon as={social.icon} boxSize="4" />}
                    variant="ghost"
                    color="black.20"
                    _hover={{ bg: "black.80", color: "white" }}
                  />
                ))}
              </HStack>
            </Flex>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
};

export default DashboardLayout;
