import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Container } from '@mui/material';
import { roundsApi } from '../api/rounds.api';
import type { RoundDetails } from '../types';
import { getRoundStatus } from '../utils/round-status';
import { RoundHeader } from '../components/round/RoundHeader';
import { GooseCard } from '../components/round/GooseCard';
import { MyStatsCard } from '../components/round/MyStatsCard';
import { TopPlayersCard } from '../components/round/TopPlayersCard';
import { LoadingState } from '../components/round/LoadingState';
import { ErrorState } from '../components/round/ErrorState';

export const Round: React.FC = () => {
  const { roundId } = useParams<{ roundId: string }>();
  const navigate = useNavigate();
  const [roundData, setRoundData] = useState<RoundDetails | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [tapping, setTapping] = useState<boolean>(false);
  const lastLoadTimeRef = useRef<number>(0);
  const loadThrottleTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!roundId) {
      navigate('/rounds');
      return;
    }
    loadRound();
    const interval = setInterval(loadRound, 3000); // Обновление каждые 3 секунды
    return () => {
      clearInterval(interval);
      if (loadThrottleTimeoutRef.current) {
        clearTimeout(loadThrottleTimeoutRef.current);
      }
    };
  }, [roundId]);

  const loadRound = async (): Promise<void> => {
    if (!roundId) return;

    try {
      setLoading(true);
      const data = await roundsApi.getRoundDetails(roundId);
      setRoundData(data);
      setError(null);
    } catch (err) {
      setError('Не удалось загрузить раунд');
      console.error('Failed to load round:', err);
    } finally {
      setLoading(false);
    }
  };

  const throttledLoadRound = (): void => {
    const now = Date.now();
    const timeSinceLastLoad = now - lastLoadTimeRef.current;
    const throttleDelay = 2000;

    if (loadThrottleTimeoutRef.current) {
      clearTimeout(loadThrottleTimeoutRef.current);
    }

    if (timeSinceLastLoad >= throttleDelay) {
      loadRound();
      lastLoadTimeRef.current = now;
    } else {
      loadThrottleTimeoutRef.current = setTimeout(() => {
        loadRound();
        lastLoadTimeRef.current = Date.now();
      }, throttleDelay - timeSinceLastLoad);
    }
  };

  const handleGooseTap = async (): Promise<void> => {
    if (!roundData || !roundId || tapping) {
      return;
    }

    const status = getRoundStatus(roundData.round);
    if (status !== 'active') {
      return;
    }

    try {
      setTapping(true);

      // Оптимистичное обновление
      setRoundData((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          myStats: {
            ...prev.myStats,
            taps: prev.myStats.taps + 1,
          },
        };
      });

      // Отправляем запрос тапа
      const tapResponse = await roundsApi.tap(roundId);

      // Обновляем данные из ответа API
      setRoundData((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          myStats: {
            taps: tapResponse.taps,
            score: tapResponse.score,
          },
        };
      });

      // Тротлированная загрузка полных данных раунда
      throttledLoadRound();
    } catch (err) {
      console.error('Failed to tap:', err);
      // В случае ошибки перезагружаем данные, чтобы синхронизироваться с сервером
      loadRound();
    } finally {
      setTapping(false);
    }
  };

  if (loading && !roundData) {
    return <LoadingState />;
  }

  if (error && !roundData) {
    return <ErrorState error={error} />;
  }

  if (!roundData) return null;

  const { round, topStats, myStats } = roundData;
  const status = getRoundStatus(round);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f5f5' }}>
      <RoundHeader roundId={round.id} status={status} />

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' } }}>
          <GooseCard
            status={status}
            startTime={round.startTime}
            endTime={round.endTime}
            totalScore={round.totalScore}
            onTap={handleGooseTap}
          />

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <MyStatsCard taps={myStats.taps} score={myStats.score} />
            <TopPlayersCard topStats={topStats} />
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

