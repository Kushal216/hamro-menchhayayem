import DirectoryPage from '@/components/layout/DirectoryPage';

function TourismPage() {
  return <DirectoryPage page="places" />;
}

export default TourismPage;
export const revalidate = 3600;
