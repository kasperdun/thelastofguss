import { type FC } from 'react';
import { Box, CircularProgress } from '@mui/material';

export const LoadingState: FC = () => {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
      <CircularProgress />
    </Box>
  );
};


