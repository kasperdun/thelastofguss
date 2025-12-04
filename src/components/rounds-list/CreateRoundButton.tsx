import { type FC } from 'react';
import { Button } from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';

interface CreateRoundButtonProps {
  onClick: () => void;
  creating: boolean;
}

export const CreateRoundButton: FC<CreateRoundButtonProps> = ({ onClick, creating }) => {
  return (
    <Button
      variant="contained"
      startIcon={<AddIcon />}
      onClick={onClick}
      disabled={creating}
    >
      {creating ? 'Создание...' : 'Создать раунд'}
    </Button>
  );
};


