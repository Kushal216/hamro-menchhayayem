import ToasterContainer from '@/components/ToasterContainer';

export const metadata = {
  title: 'Admin - Hamro Menchhayayem',
  description: 'This is the Admin of Hamro Menchhayayem Website.',
  robots: {
    index: false,
    follow: false,
  },
  icons: {
    icon: '/images/logo.webp',
  },
};

export default function RootLayout({ children }) {
  return (
    <div className="min-h-screen bg-app-bg text-text-primary">
      {children}
      <ToasterContainer />
    </div>
  );
}
export const dynamic = 'force-dynamic';