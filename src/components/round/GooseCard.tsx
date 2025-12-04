import React, { useRef, useCallback } from 'react';
import { Box, Paper, Typography } from '@mui/material';
import type { RoundStatus } from '../../utils/round-status';
import gooseImage from '../../assets/goose.png';
import quack1 from '../../assets/quack1.mp3';
import quack2 from '../../assets/quack2.mp3';

interface GooseCardProps {
  status: RoundStatus;
  startTime: string;
  endTime: string;
  totalScore: number;
  onTap: () => void;
}

export const GooseCard: React.FC<GooseCardProps> = ({
  status,
  startTime,
  endTime,
  totalScore,
  onTap
}) => {
  const gooseRef = useRef<HTMLImageElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const playRandomQuack = useCallback(() => {
    const sounds = [quack1, quack2];
    const randomSound = sounds[Math.floor(Math.random() * sounds.length)];
    
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    
    audioRef.current = new Audio(randomSound);
    audioRef.current.volume = 0.5;
    audioRef.current.play().catch((err) => console.log('Audio play failed:', err));
  }, []);

  const handleClick = useCallback(() => {
    if (status === 'active') {
      onTap();
      playRandomQuack();
    }
  }, [status, onTap, playRandomQuack]);

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Гусь с мутацией G-42
      </Typography>
      <Box
        sx={{
          width: '100%',
          height: 400,
          bgcolor: status === 'active' ? '#e3f2fd' : '#f5f5f5',
          borderRadius: 2,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Box
          component="img"
          ref={gooseRef}
          src={gooseImage}
          alt="Гусь"
          onClick={handleClick}
          sx={{
            height: '350px',
            objectFit: 'contain',
            userSelect: 'none',
            opacity: status === 'active' ? 1 : 0.5,
            cursor: status === 'active' ? 'pointer' : 'default',
            transition: 'transform 0.1s',
            '&:active': status === 'active'
              ? {
                  transform: 'scale(0.95)',
                }
              : {},
          }}
        />
        {status === 'active' && (
          <Typography
            variant="caption"
            sx={{
              position: 'absolute',
              bottom: 16,
              textAlign: 'center',
              color: 'text.secondary',
            }}
          >
            Тапай по гусю!
          </Typography>
        )}
        {status === 'pending' && (
          <Typography
            variant="body1"
            sx={{
              position: 'absolute',
              textAlign: 'center',
              color: 'text.secondary',
            }}
          >
            Раунд ещё не начался
          </Typography>
        )}
        {status === 'finished' && (
          <Typography
            variant="body1"
            sx={{
              position: 'absolute',
              textAlign: 'center',
              color: 'text.secondary',
            }}
          >
            Раунд завершён
          </Typography>
        )}
      </Box>
      <Box sx={{ mt: 2, display: 'flex', gap: 2, justifyContent: 'space-around' }}>
        <Box>
          <Typography variant="caption" color="text.secondary">
            Начало
          </Typography>
          <Typography variant="body2">
            {new Date(startTime).toLocaleString('ru-RU')}
          </Typography>
        </Box>
        <Box>
          <Typography variant="caption" color="text.secondary">
            Конец
          </Typography>
          <Typography variant="body2">
            {new Date(endTime).toLocaleString('ru-RU')}
          </Typography>
        </Box>
        <Box>
          <Typography variant="caption" color="text.secondary">
            Общий счёт
          </Typography>
          <Typography variant="body2">
            {totalScore}
          </Typography>
        </Box>
      </Box>
    </Paper>
  );
};

