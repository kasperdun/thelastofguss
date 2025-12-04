import { type FC } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Container, Alert, AppBar, Toolbar, IconButton, Typography } from '@mui/material';
import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';

interface ErrorStateProps {
  error: string;
}

export const ErrorState: FC<ErrorStateProps> = ({ error }) => {
  const navigate = useNavigate();

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f5f5' }}>
      <AppBar position="static">
        <Toolbar>
          <IconButton edge="start" color="inherit" onClick={() => navigate('/rounds')}>
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h6">Раунд</Typography>
        </Toolbar>
      </AppBar>
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    </Box>
  );
};


