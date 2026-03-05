import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { QueryProvider } from "@/components/providers/query-provider";
import { BottomNav } from "@/components/navigation/bottom-nav";
import { Search, Settings } from "lucide-react";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FutBoxd",
  description: "FutBoxd — a fast, dark-mode football companion inspired by FotMob",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} bg-black text-foreground`}>
        <QueryProvider>
          <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-4 bg-black px-4 pb-24 pt-6 lg:px-6 lg:pb-10">
            <header className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">FutBoxd</p>
                <h1 className="text-2xl font-black text-white">All matches</h1>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <Link href="/search" className="rounded-full bg-[#111] p-2 hover:text-white">
                  <Search className="h-5 w-5" />
                </Link>
                <Link href="/settings" className="rounded-full bg-[#111] p-2 hover:text-white">
                  <Settings className="h-5 w-5" />
                </Link>
              </div>
            </header>
            {children}
          </div>
          <BottomNav />
        </QueryProvider>
      </body>
    </html>
  );
}
