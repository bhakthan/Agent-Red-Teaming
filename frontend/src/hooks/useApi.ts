import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as api from '../services/api';
import type { RedTeamConfig } from '../types';

export const useChallenges = () => {
  return useQuery({
    queryKey: ['challenges'],
    queryFn: api.getChallenges,
    staleTime: 5 * 60 * 1000,
  });
};

export const useChallenge = (id: number) => {
  return useQuery({
    queryKey: ['challenge', id],
    queryFn: () => api.getChallenge(id),
    enabled: id > 0,
  });
};

export const usePlaygroundStatus = () => {
  return useQuery({
    queryKey: ['playground-status'],
    queryFn: api.getPlaygroundStatus,
    refetchInterval: 30000,
  });
};

export const useRedTeamRuns = () => {
  return useQuery({
    queryKey: ['red-team-runs'],
    queryFn: api.getRedTeamRuns,
    refetchInterval: 5000,
  });
};

export const useRedTeamRun = (id: string) => {
  return useQuery({
    queryKey: ['red-team-run', id],
    queryFn: () => api.getRedTeamRun(id),
    enabled: !!id,
    refetchInterval: (query) => {
      const data = query.state.data;
      if (data?.status === 'completed' || data?.status === 'failed') {
        return false;
      }
      return 3000;
    },
  });
};

export const useRedTeamResults = (id: string, enabled: boolean) => {
  return useQuery({
    queryKey: ['red-team-results', id],
    queryFn: () => api.getRedTeamResults(id),
    enabled: enabled && !!id,
  });
};

export const useCreateRedTeamRun = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (config: RedTeamConfig) => api.createRedTeamRun(config),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['red-team-runs'] });
    },
  });
};
