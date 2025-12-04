export type RoundStatus = 'active' | 'pending' | 'finished';

export const getRoundStatus = (round: { startTime: string; endTime: string }): RoundStatus => {
  const now = new Date().getTime();
  const start = new Date(round.startTime).getTime();
  const end = new Date(round.endTime).getTime();

  if (now < start) return 'pending';
  if (now >= start && now < end) return 'active';
  return 'finished';
};

export const getStatusColor = (status: RoundStatus): 'default' | 'success' | 'warning' => {
  switch (status) {
    case 'active':
      return 'success';
    case 'pending':
      return 'warning';
    case 'finished':
      return 'default';
    default:
      return 'default';
  }
};

export const getStatusLabel = (status: RoundStatus): string => {
  switch (status) {
    case 'active':
      return 'Активен';
    case 'pending':
      return 'Запланирован';
    case 'finished':
      return 'Завершён';
    default:
      return status;
  }
};


