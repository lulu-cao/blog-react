'use client';

import React from 'react';
import { Box, Container, Typography } from '@mui/material';
import { blogs } from '@/lib/mock';
import { SearchInput } from './SearchInput';
import { BlogsTable } from './BlogsTable';

export default function BlogsPage() {
  const [searchQuery, setSearchQuery] = React.useState('');

  return (
    <Container maxWidth="lg" className="py-8">
      <Box className="mb-6">
        <Typography variant="h4" className="mb-2 font-bold">
          Blog Management Dashboard
        </Typography>
        <Typography variant="body2" color="textSecondary">
          Search and manage blog posts
        </Typography>
      </Box>

      <Box className="mb-6">
        <SearchInput onSearch={setSearchQuery} />
      </Box>

      <BlogsTable blogs={blogs} searchQuery={searchQuery} />
    </Container>
  );
}
