import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { ExternalBlob } from '../backend';

interface AddWatchParams {
  brand: string;
  name: string;
  description: string;
  price: number;
  image: ExternalBlob;
}

export function useAddWatch() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: AddWatchParams) => {
      if (!actor) {
        throw new Error('Actor not initialized');
      }
      await actor.addWatch(
        params.brand,
        params.name,
        params.description,
        params.price,
        params.image
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['watches'] });
    },
  });
}
