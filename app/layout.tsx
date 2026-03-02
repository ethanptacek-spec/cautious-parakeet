import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Reality Simulator',
  description: 'Explore branching life timelines powered by AI-like simulation logic.',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
