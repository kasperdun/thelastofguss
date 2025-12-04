import { type FC } from 'react';
import { AppBar, Toolbar, Typography, Button } from '@mui/material';
import { Logout as LogoutIcon } from '@mui/icons-material';

interface RoundsListHeaderProps {
  username: string;
  onLogout: () => void;
}

export const RoundsListHeader: FC<RoundsListHeaderProps> = ({ username, onLogout }) => {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          The Last of Guss
        </Typography>
        <Typography variant="body1" sx={{ mr: 2 }}>
          {username}
        </Typography>
        <Button color="inherit" startIcon={<LogoutIcon />} onClick={onLogout}>
          Выйти
        </Button>
      </Toolbar>
    </AppBar>
  );
};


