import type {Metadata} from 'next';
import './globals.css'; // Global styles
import Providers from '../components/providers';
import Cursor from '../components/cursor';
import NoiseOverlay from '../components/noise';
import Navbar from '../components/navbar';

export const metadata: Metadata = {
  title: 'WE SHOOT VISUALS | Underground Creative Studio',
  description: 'Cinematic underground creative manifesto.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning className="antialiased selection:bg-orange selection:text-black">
        <Providers>
          <Cursor />
          <NoiseOverlay />
          <Navbar />
          {children}
        </Providers>
      </body>
    </html>
  );
}
