import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/layout/Sidebar";
import { MobileHeader } from "@/components/layout/MobileHeader";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Slayer Legend Brasil",
  description: "Wiki da comunidade brasileira de Slayer Legend",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <body className={`${geistSans.variable} ${geistSans.className} antialiased`}>
        <Sidebar />
        <MobileHeader />
        <main className="md:ml-60 pt-14 md:pt-0 min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
