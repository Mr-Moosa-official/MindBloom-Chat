import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import SiteNav from '@/components/site-nav';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'MindBloom Chat',
  description: 'Your personal AI companion for mental wellness.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className={cn("font-body bg-background text-foreground antialiased")}>
        <div className="flex min-h-screen w-full">
          <SiteNav />
          <div className="flex flex-1 flex-col">
            {children}
          </div>
        </div>
        <Toaster />
      </body>
    </html>
  );
}
