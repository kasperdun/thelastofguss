import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Container, Typography, Paper, List, CircularProgress, Alert } from '@mui/material';
import { useAuth } from '../contexts/AuthContext';
import { roundsApi } from '../api/rounds.api';
import type { Round } from '../types';
import { RoundsListHeader } from '../components/rounds-list/RoundsListHeader';
import { RoundListItem } from '../components/rounds-list/RoundListItem';
import { EmptyState } from '../components/rounds-list/EmptyState';
import { CreateRoundButton } from '../components/rounds-list/CreateRoundButton';

export const RoundsList: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout, isAdmin } = useAuth();
  const [rounds, setRounds] = useState<Round[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [creating, setCreating] = useState<boolean>(false);

  useEffect(() => {
    loadRounds();
  }, []);

  const loadRounds = async (): Promise<void> => {
    try {
      setLoading(true);
      const response = await roundsApi.getRounds({ limit: 50 });
      setRounds(response.data);
      setError(null);
    } catch (err) {
      setError('Не удалось загрузить список раундов');
      console.error('Failed to load rounds:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateRound = async (): Promise<void> => {
    try {
      setCreating(true);
      const created = await roundsApi.createRound();
      navigate(`/rounds/${created.id}`);
    } catch (err) {
      console.error('Failed to create round:', err);
      setError('Не удалось создать раунд');
    } finally {
      setCreating(false);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f5f5' }}>
      <RoundsListHeader username={user?.username || ''} onLogout={logout} />

      <Container maxWidth="md" sx={{ py: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h4" component="h1">
            Раунды
          </Typography>
          {isAdmin && <CreateRoundButton onClick={handleCreateRound} creating={creating} />}
        </Box>

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        ) : rounds.length === 0 ? (
          <EmptyState />
        ) : (
          <Paper>
            <List>
              {rounds.map((round, index) => (
                <RoundListItem
                  key={round.id}
                  round={round}
                  onClick={() => navigate(`/rounds/${round.id}`)}
                  showDivider={index < rounds.length - 1}
                />
              ))}
            </List>
          </Paper>
        )}
      </Container>
    </Box>
  );
};

