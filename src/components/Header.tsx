import { Avatar, Box, Flex, Input, InputGroup, InputLeftElement } from '@chakra-ui/react';
import { MdSearch } from 'react-icons/md';

const Header = () => {
  return (
    <Flex justify="space-between" align="center" p={4}>
      <Box>
        <InputGroup>
          <InputLeftElement pointerEvents="none">
            <MdSearch color="gray.300" />
          </InputLeftElement>
          <Input type="text" placeholder="Search..." bg="gray.700" borderColor="gray.600" />
        </InputGroup>
      </Box>
      <Box>
        <Avatar name="User" />
      </Box>
    </Flex>
  );
};

export default Header;
