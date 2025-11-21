import { Box, Flex } from '@chakra-ui/react';
import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

const Layout = ({ children }) => {
  return (
    <Flex>
      <Sidebar />
      <Box flex="1">
        <Header />
        <Box p={8}>{children}</Box>
      </Box>
    </Flex>
  );
};

export default Layout;
