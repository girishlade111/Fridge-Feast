import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from '@/components/ui/toaster';
import './globals.css';
import { Github, Instagram, Linkedin, Codepen, Mail } from 'lucide-react';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Fridge Feast',
  description: 'Generate meal ideas from your fridge ingredients.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const currentYear = new Date().getFullYear();
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <body className={`${inter.className} antialiased h-full flex flex-col`} suppressHydrationWarning>
        <div className="flex-grow">{children}</div>
        <footer className="bg-secondary text-secondary-foreground py-8">
          <div className="container mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-center md:text-left mb-4 md:mb-0">
              © {currentYear} Fridge Feast. All rights reserved.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/girish_lade_/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Instagram className="h-6 w-6 hover:text-primary transition-colors" />
              </a>
              <a href="https://www.linkedin.com/in/girish-lade-075bba201/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin className="h-6 w-6 hover:text-primary transition-colors" />
              </a>
              <a href="https://github.com/girishlade111" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github className="h-6 w-6 hover:text-primary transition-colors" />
              </a>
              <a href="https://codepen.io/Girish-Lade-the-looper" target="_blank" rel="noopener noreferrer" aria-label="Codepen">
                <Codepen className="h-6 w-6 hover:text-primary transition-colors" />
              </a>
              <a href="mailto:girishlade111@gmail.com" aria-label="Email">
                <Mail className="h-6 w-6 hover:text-primary transition-colors" />
              </a>
            </div>
          </div>
        </footer>
        <Toaster />
      </body>
    </html>
  );
}
