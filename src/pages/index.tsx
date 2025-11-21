import { Box } from '@chakra-ui/react';
import Head from 'next/head';
import Layout from '../components/Layout';
import MainContent from '../components/MainContent';

const Home = () => {
  return (
    <Box>
      <Head>
        <title>J.D. Handbook</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main>
        <Layout>
          <MainContent />
        </Layout>
      </main>
    </Box>
  );
};

export default Home;
