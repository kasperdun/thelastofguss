import { type FC } from 'react';
import { Paper, Typography } from '@mui/material';

export const EmptyState: FC = () => {
  return (
    <Paper sx={{ p: 4, textAlign: 'center' }}>
      <Typography variant="body1" color="text.secondary">
        Раунды пока не созданы
      </Typography>
    </Paper>
  );
};


