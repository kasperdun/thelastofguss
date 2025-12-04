import { type FC } from 'react';
import { Box, Paper, Typography } from '@mui/material';

interface MyStatsCardProps {
  taps: number;
  score: number;
}

export const MyStatsCard: FC<MyStatsCardProps> = ({ taps, score }) => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Твоя статистика
      </Typography>
      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'space-around', mt: 2 }}>
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="h4" color="primary">
            {taps}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Тапов
          </Typography>
        </Box>
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="h4" color="primary">
            {score}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Очков
          </Typography>
        </Box>
      </Box>
    </Paper>
  );
};


