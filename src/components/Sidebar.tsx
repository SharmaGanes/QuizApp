import { Box, VStack, Heading, Link, Text, Icon } from '@chakra-ui/react';
import {
  MdHome,
  MdArrowDropDown,
  MdEmergency,
  MdOutlineBiotech,
  MdOutlineMedicalServices,
  MdWaterDrop,
  MdOutlineWbSunny,
  MdOutlineBedtime,
  MdToggleOn,
  MdDarkMode,
} from 'react-icons/md';

const Sidebar = () => {
  return (
    <Box
      w="250px"
      bg="gray.900"
      color="white"
      h="100vh"
      p={4}
      display="flex"
      flexDirection="column"
      justifyContent="space-between"
    >
      <Box>
        <Heading as="h1" size="md" mb={8}>
          J.D. Handbook
        </Heading>

        <VStack align="stretch" spacing={2}>
          <Text fontSize="xs" color="gray.500">
            START HERE
          </Text>
          <Link href="#" _hover={{ textDecoration: 'none', bg: 'gray.700' }} p={2} borderRadius="md" display="flex" alignItems="center">
            <Icon as={MdHome} mr={2} />
            Welcome
          </Link>
          <Link href="#" _hover={{ textDecoration: 'none', bg: 'gray.700' }} p={2} borderRadius="md" display="flex" alignItems="center" justifyContent="space-between">
            <Box display="flex" alignItems="center">
              <Icon as={MdOutlineMedicalServices} mr={2} />
              First Steps
            </Box>
            <Icon as={MdArrowDropDown} />
          </Link>

          <Text fontSize="xs" color="gray.500" mt={6}>
            SPECIALTIES
          </Text>
          <Link href="#" _hover={{ textDecoration: 'none', bg: 'gray.700' }} p={2} borderRadius="md" display="flex" alignItems="center">
            <Icon as={MdEmergency} mr={2} />
            Emergency Surgery
          </Link>
          <Link href="#" _hover={{ textDecoration: 'none', bg: 'gray.700' }} p={2} borderRadius="md" display="flex" alignItems="center">
            <Icon as={MdOutlineBiotech} mr={2} />
            Colorectal Surgery
          </Link>
          <Link href="#" _hover={{ textDecoration: 'none', bg: 'gray.700' }} p={2} borderRadius="md" display="flex" alignItems="center">
            <Icon as={MdOutlineMedicalServices} mr={2} />
            Upper GI
          </Link>
          <Link href="#" _hover={{ textDecoration: 'none', bg: 'gray.700' }} p={2} borderRadius="md" display="flex" alignItems="center">
            <Icon as={MdWaterDrop} mr={2} />
            Urology
          </Link>

          <Text fontSize="xs" color="gray.500" mt={6}>
            ON-CALL
          </Text>
          <Link href="#" _hover={{ textDecoration: 'none', bg: 'gray.700' }} p={2} borderRadius="md" display="flex" alignItems="center">
            <Icon as={MdOutlineBedtime} mr={2} />
            Twilights
          </Link>
          <Link href="#" _hover={{ textDecoration: 'none', bg: 'gray.700' }} p={2} borderRadius="md" display="flex" alignItems="center">
            <Icon as={MdOutlineWbSunny} mr={2} />
            Weekends
          </Link>
        </VStack>
      </Box>

      <Box>
        <Link href="#" _hover={{ textDecoration: 'none', bg: 'gray.700' }} p={2} borderRadius="md" display="flex" alignItems="center" justifyContent="space-between">
            <Box display="flex" alignItems="center">
                <Icon as={MdDarkMode} mr={2} />
                Dark Mode
            </Box>
          <Icon as={MdToggleOn} />
        </Link>
      </Box>
    </Box>
  );
};

export default Sidebar;
