import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "DevStudy | React e Next.js",
  description: "Aprenda sobre React, TypeScript, Vite e Next.js.",
};

export default function RootLayout({
                                     children,
                                   }: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <html lang="pt-BR">
      <body className="flex min-h-screen flex-col bg-slate-950">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12">
        {children}
      </main>
      <Footer />
      </body>
      </html>
  );
}
