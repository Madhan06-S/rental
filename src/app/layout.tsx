import type { Metadata } from "next";
import Link from 'next/link';
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-heading" });

export const metadata: Metadata = {
  title: "RideCovai | Premium Car Rental in Coimbatore",
  description: "Experience luxury and comfort with RideCovai, the premier car rental service in Coimbatore. Self-drive or with a driver, we have the perfect vehicle for you.",
  keywords: ["car rental", "Coimbatore", "luxury car rental", "self-drive", "with driver", "RideCovai"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${outfit.variable} antialiased bg-background text-foreground selection:bg-primary selection:text-primary-foreground min-h-screen flex flex-col`}
      >
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <Link href="/" className="font-heading font-bold text-2xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-gray-500">
              RideCovai
            </Link>
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
              <Link href="/#fleet-section" className="transition-colors hover:text-primary">Fleet</Link>
              <Link href="/#corporate" className="transition-colors hover:text-primary">Corporate</Link>
              <Link href="/#about" className="transition-colors hover:text-primary">About Us</Link>
              <Link href="/#contact" className="transition-colors hover:text-primary">Contact</Link>
            </nav>
            <div className="flex items-center gap-4">
              <Link href="/login" className="text-sm font-medium hover:underline underline-offset-4">Log in</Link>
              <Link href="/signup" className="bg-primary text-primary-foreground text-sm font-medium px-4 py-2 rounded-md hover:bg-primary/90 transition-colors">Sign up</Link>
            </div>
          </div>
        </header>

        <main className="flex-1">
          {children}
        </main>

        <footer className="border-t border-border mt-auto py-8 md:py-12">
          <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-500">
              &copy; {new Date().getFullYear()} RideCovai. All rights reserved.
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <Link href="/" className="hover:text-primary transition-colors">Privacy Policy</Link>
              <Link href="/" className="hover:text-primary transition-colors">Terms of Service</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
