'use client';

import OurCard from '@/components/ui/OurCard';
import { itemsQueryOptions } from '@/lib/queries';
import { useQuery } from '@tanstack/react-query';

export default function MunicipalityRepresentatives() {
  const { data: response } = useQuery(itemsQueryOptions('people'));
  const people = response?.data || [];
  const representatives = [
    ...people.filter((item) => item.position === 'अध्यक्ष'),
    ...people.filter((item) => item.position !== 'अध्यक्ष'),
  ];

  if (representatives.length === 0) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {representatives.map((item, index) => (
        <OurCard
          key={item._id || index}
          image={item.photo}
          name={item.name}
          position={item.position}
          email={item.email}
          phone={item.phone}
          facebook={item.facebook}
          imgHeight={96}
          imgWidth={96}
          variant="profile"
        />
      ))}
    </div>
  );
}
