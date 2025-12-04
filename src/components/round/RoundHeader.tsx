import { type FC } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppBar, Toolbar, IconButton, Typography, Chip } from '@mui/material';
import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import { type RoundStatus, getStatusColor, getStatusLabel } from '../../utils/round-status';

interface RoundHeaderProps {
  roundId: string;
  status: RoundStatus;
}

export const RoundHeader: FC<RoundHeaderProps> = ({ roundId, status }) => {
  const navigate = useNavigate();

  return (
    <AppBar position="static">
      <Toolbar>
        <IconButton edge="start" color="inherit" onClick={() => navigate('/rounds')}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Раунд {roundId.slice(0, 8)}
        </Typography>
        <Chip label={getStatusLabel(status)} color={getStatusColor(status)} />
      </Toolbar>
    </AppBar>
  );
};


