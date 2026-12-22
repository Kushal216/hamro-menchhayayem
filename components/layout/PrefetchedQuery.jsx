import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import createQueryClient from '@/lib/queryClient';

export default async function PrefetchedQuery({ queryOptions, children }) {
  const queryClient = createQueryClient();
  await queryClient.prefetchQuery(queryOptions);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      {children}
    </HydrationBoundary>
  );
}
