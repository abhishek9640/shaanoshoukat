import type { Metadata } from 'next';
import './globals.css';
import Providers from '@/components/Providers';

export const metadata: Metadata = {
  title: 'Shaano Shoukat — Premium Home Decor',
  description: 'Elevate your living spaces with handcrafted home decor, artisan furniture, designer lighting, and curated interior pieces.',
  keywords: 'home decor, interior design, furniture, lighting, luxury home, artisan decor, shaano shoukat',
  openGraph: {
    title: 'Shaano Shoukat — Premium Home Decor',
    description: 'Elevate your living spaces with premium home decor',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
