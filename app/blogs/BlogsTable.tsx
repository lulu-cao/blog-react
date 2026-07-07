'use client';

import {
  Table,
  TableContainer,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Paper,
  Box,
  Typography,
} from '@mui/material';
import SearchOffIcon from '@mui/icons-material/SearchOff';
import { HighlightText } from './HighlightText';

interface Blog {
  id: number;
  title: string;
  author: {
    username: string;
  };
  updatedAt: Date;
}

interface BlogsTableProps {
  blogs: Blog[];
  searchQuery: string;
}

export function BlogsTable({ blogs, searchQuery }: BlogsTableProps) {
  const filteredBlogs = blogs.filter((blog) =>
    blog.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (filteredBlogs.length === 0) {
    return (
      <Box className="flex flex-col items-center justify-center py-12 gap-4">
        <SearchOffIcon sx={{ fontSize: 48, color: 'text.secondary' }} />
        <Typography variant="h6" color="textSecondary">
          {searchQuery
            ? 'No blogs match your search'
            : 'No blogs found'}
        </Typography>
        {searchQuery && (
          <Typography variant="body2" color="textSecondary">
            Try adjusting your search query
          </Typography>
        )}
      </Box>
    );
  }

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow className="bg-gray-50 dark:bg-gray-800">
            <TableCell className="font-semibold">Title</TableCell>
            <TableCell className="font-semibold">Author</TableCell>
            <TableCell className="font-semibold">Updated Date</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {filteredBlogs.map((blog) => (
            <TableRow key={blog.id}>
              <TableCell>
                <HighlightText text={blog.title} query={searchQuery} />
              </TableCell>
              <TableCell>{blog.author.username}</TableCell>
              <TableCell>{formatDate(blog.updatedAt)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
