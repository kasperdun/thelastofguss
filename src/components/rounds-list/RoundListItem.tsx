import { type FC } from 'react';
import { Box, ListItem, ListItemButton, ListItemText, Typography, Chip } from '@mui/material';
import type { Round } from '../../types';
import { getRoundStatus, getStatusColor, getStatusLabel } from '../../utils/round-status';

interface RoundListItemProps {
  round: Round;
  onClick: () => void;
  showDivider?: boolean;
}

export const RoundListItem: FC<RoundListItemProps> = ({ round, onClick, showDivider }) => {
  const status = getRoundStatus(round);

  return (
    <>
      <ListItem disablePadding>
        <ListItemButton onClick={onClick}>
          <ListItemText
            primary={
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="body1">Раунд {round.id.slice(0, 8)}</Typography>
                <Chip
                  label={getStatusLabel(status)}
                  color={getStatusColor(status)}
                  size="small"
                />
                <Chip
                  label={`Счёт: ${round.totalScore}`}
                  size="small"
                  variant="outlined"
                />
              </Box>
            }
            secondary={`Начало: ${new Date(round.startTime).toLocaleString('ru-RU')} | Конец: ${new Date(round.endTime).toLocaleString('ru-RU')}`}
          />
        </ListItemButton>
      </ListItem>
      {showDivider && <Box sx={{ borderBottom: 1, borderColor: 'divider' }} />}
    </>
  );
};


