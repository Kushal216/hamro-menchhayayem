import DirectoryPage from '@/components/layout/DirectoryPage';

export default function SchoolPage() {
  return <DirectoryPage page="schools" />;
}

export const revalidate = 3600;
