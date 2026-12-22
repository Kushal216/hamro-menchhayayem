import Container from './Container';
import BackButton from './BackButton';
import { fetchItem } from '@/lib/fetchItem';
import CoverImage from './CoverImage';
import MarkdownViewer from './MarkdownViewer';

export default async function ItemDetails({ route, id }) {
  const res = await fetchItem(route, id);
  const item = res.data;

  return (
    <Container>
      <div className="flex flex-col gap-8">
        <BackButton />
        <h1 className="text-[28px] font-bold leading-[38px] text-[#111827]">
          {item.title}
        </h1>
        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="order-1 md:order-2">
            <CoverImage
              title={item.title}
              coverImage={item.coverImage || '/images/fallback-image.jpg'}
              route={`/${route}/${id}`}
              video={item.video}
              gallery={item.gallery}
              location={item.location}
            />
          </div>
          <section
            className="order-2 rounded-md bg-white p-6 shadow-sm md:order-1 lg:p-8"
          >
            <MarkdownViewer content={item.description} />
          </section>
        </div>
      </div>
    </Container>
  );
}
