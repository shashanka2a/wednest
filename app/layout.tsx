import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'WedNest | Your Dream Wedding, Within Budget',
  description: 'Your Dream Wedding, Within Budget. The premier wedding vendor marketplace for Tier-2 and Tier-3 cities in India.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap" rel="stylesheet" />
        
        {/* Geist Font */}
        <link href="https://cdn.jsdelivr.net/npm/geist@1.0.0/dist/fonts/geist-sans/style.css" rel="stylesheet" />
        
        {/* Tailwind CSS Script - In production Next.js, you'd usually install tailwindcss via npm, but keeping CDN for compatibility with current setup instructions */}
        <script src="https://cdn.tailwindcss.com"></script>
        <script dangerouslySetInnerHTML={{
          __html: `
            tailwind.config = {
              theme: {
                extend: {
                  colors: {
                    rose: {
                      50: '#FDF8F5',
                      100: '#FCEDE8',
                      200: '#F5D5C6',
                      300: '#EABDA9',
                      400: '#DFA58D',
                      500: '#C58C78',
                      600: '#AE725E',
                      700: '#8E5646',
                      800: '#754539',
                      900: '#3D221C',
                    },
                    gold: {
                      500: '#D4AF37',
                    }
                  },
                  fontFamily: {
                    sans: ['Geist Sans', 'Inter', 'sans-serif'],
                    serif: ['Playfair Display', 'serif'],
                  }
                }
              }
            }
          `
        }} />
      </head>
      <body>{children}</body>
    </html>
  );
}