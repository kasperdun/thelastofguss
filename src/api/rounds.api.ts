import { apiClient } from './client';
import { API_ENDPOINTS } from '../config/api.config';
import type { Round, RoundDetails, RoundsListResponse, TapResponse, RoundStatusFilter } from '../types';

export const roundsApi = {
  getRounds: async (params?: {
    cursor?: string;
    limit?: number;
    status?: RoundStatusFilter;
  }): Promise<RoundsListResponse> => {
    const queryParams = new URLSearchParams();
    if (params?.cursor) queryParams.append('cursor', params.cursor);
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.status) queryParams.append('status', params.status);
    
    const url = queryParams.toString() 
      ? `${API_ENDPOINTS.ROUNDS.LIST}?${queryParams.toString()}`
      : API_ENDPOINTS.ROUNDS.LIST;
    
    return apiClient.get<RoundsListResponse>(url);
  },

  getRoundDetails: async (id: string): Promise<RoundDetails> => {
    return apiClient.get<RoundDetails>(API_ENDPOINTS.ROUNDS.DETAILS(id));
  },

  createRound: async (): Promise<Round> => {
    return apiClient.post<Round>(API_ENDPOINTS.ROUNDS.CREATE);
  },

  tap: async (roundId: string): Promise<TapResponse> => {
    return apiClient.post<TapResponse>(API_ENDPOINTS.ROUNDS.TAP(roundId));
  },
};

