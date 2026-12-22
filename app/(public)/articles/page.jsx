import DirectoryPage from '@/components/layout/DirectoryPage';

export default function ArticlesPage() {
  return <DirectoryPage page="articles" />;
}

export const revalidate = 3600;
