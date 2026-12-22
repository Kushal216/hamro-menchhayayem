import ItemDetailsClient from './ItemDetailsClient';
import PrefetchedQuery from './PrefetchedQuery';
import { itemQueryOptions } from '@/lib/queries';

export default function ItemDetails({ route, id, initialItem }) {
  const details = (
    <ItemDetailsClient route={route} id={id} initialItem={initialItem} />
  );

  if (initialItem) {
    return details;
  }

  return (
    <PrefetchedQuery queryOptions={itemQueryOptions(route, id)}>
      {details}
    </PrefetchedQuery>
  );
}
