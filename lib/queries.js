import fetchData, { fetchItem } from '@/lib/fetchItem';

export const queryKeys = {
  items: (route) => ['items', route],
  item: (route, id) => ['item', route, String(id)],
  itemRoute: (route) => ['item', route],
};

export function itemsQueryOptions(route) {
  return {
    queryKey: queryKeys.items(route),
    queryFn: ({ signal }) => fetchData(route, { signal }),
  };
}

export function itemQueryOptions(route, id) {
  return {
    queryKey: queryKeys.item(route, id),
    queryFn: ({ signal }) => fetchItem(route, id, { signal }),
  };
}

export async function invalidateItemQueries(queryClient, route) {
  await Promise.all([
    queryClient.invalidateQueries({ queryKey: queryKeys.items(route) }),
    queryClient.invalidateQueries({ queryKey: queryKeys.itemRoute(route) }),
  ]);
}
