import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { GenderInformation } from '../backend';

export function useGetCallerGenderInfo() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<GenderInformation | null>({
    queryKey: ['callerGenderInfo'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      try {
        const principal = await actor.getCallerUserRole();
        if (!principal) return null;
        
        // Get caller's own principal - the backend will validate
        const identity = (actor as any)._identity;
        if (!identity) return null;
        
        const callerPrincipal = identity.getPrincipal();
        const info = await actor.getGenderInformation(callerPrincipal);
        return info;
      } catch (error: any) {
        if (error.message?.includes('does not exist')) {
          return null;
        }
        throw error;
      }
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useRegisterGenderInfo() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ genderLabel, pronouns }: { genderLabel: string; pronouns: string }) => {
      if (!actor) throw new Error('Actor not available');
      await actor.registerGenderInformation(genderLabel, pronouns);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['callerGenderInfo'] });
      queryClient.invalidateQueries({ queryKey: ['allGenderLabels'] });
      queryClient.invalidateQueries({ queryKey: ['registrationStats'] });
    },
  });
}

export function useGetAllGenderLabels() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<string[]>({
    queryKey: ['allGenderLabels'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllGenderLabels();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useGetRegistrationStats() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<{ total: bigint; breakdown: [string, bigint][] }>({
    queryKey: ['registrationStats'],
    queryFn: async () => {
      if (!actor) return { total: BigInt(0), breakdown: [] };
      const [total, breakdown] = await Promise.all([
        actor.getTotalRegisteredUsers(),
        actor.getGenderLabelCounts(),
      ]);
      return { total, breakdown };
    },
    enabled: !!actor && !actorFetching,
  });
}
