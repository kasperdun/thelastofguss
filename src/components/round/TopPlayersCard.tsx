import { type FC } from 'react';
import {
  Paper,
  Typography,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from '@mui/material';

interface TopPlayer {
  user: {
    username: string;
  };
  score: number;
}

interface TopPlayersCardProps {
  topStats: TopPlayer[];
}

export const TopPlayersCard: FC<TopPlayersCardProps> = ({ topStats }) => {
  return (
    <Paper sx={{ p: 3, flexGrow: 1 }}>
      <Typography variant="h6" gutterBottom>
        Топ игроков
      </Typography>
      {topStats.length === 0 ? (
        <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 4 }}>
          Пока нет тапов
        </Typography>
      ) : (
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>#</TableCell>
                <TableCell>Игрок</TableCell>
                <TableCell align="right">Очки</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {topStats.map((entry, index) => (
                <TableRow key={entry.user.username}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{entry.user.username}</TableCell>
                  <TableCell align="right">{entry.score}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Paper>
  );
};


