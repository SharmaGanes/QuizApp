import { Box, Heading, Text } from '@chakra-ui/react';

const MainContent = () => {
  return (
    <Box>
      <Text color="blue.500">General Surgery Rotation</Text>
      <Heading as="h1" size="4xl" mt={2}>
        Junior Doctor Handbook
      </Heading>
      <Text color="gray.500" mt={4} fontSize="xl">
        Your essential on-the-go resource for navigating the demands of your general surgery rotation with confidence.
      </Text>

      <Box bg="gray.800" p={8} borderRadius="lg" mt={12}>
        <Heading as="h2" size="lg">
          Welcome to the Team
        </Heading>
        <Text color="gray.400" mt={4}>
          Congratulations on starting your General Surgery rotation! We've been in your shoes and understand the steep learning curve. This handbook is built by junior doctors, for junior doctors, to help you hit the ground running.
        </Text>
      </Box>
    </Box>
  );
};

export default MainContent;
