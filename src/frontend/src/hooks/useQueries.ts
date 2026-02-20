import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Watch } from '../backend';

export function useGetAllWatches() {
  const { actor, isFetching } = useActor();

  return useQuery<Watch[]>({
    queryKey: ['watches'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllWatches();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetWatch(id: bigint) {
  const { actor, isFetching } = useActor();

  return useQuery<Watch>({
    queryKey: ['watch', id.toString()],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.getWatch(id);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetWatchesByBrand(brand: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Watch[]>({
    queryKey: ['watches', 'brand', brand],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getWatchesByBrand(brand);
    },
    enabled: !!actor && !isFetching && !!brand,
  });
}
