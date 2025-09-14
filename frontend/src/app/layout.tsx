import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Navbar } from "@/components/navbar";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sapiens Analytics | Аналитика клиентов на базе ИИ",
  description: "Анализируйте поведение, находите паттерны и создавайте персональные предложения с помощью ИИ. Быстро, безопасно, наглядно.",
  keywords: "аналитика, ИИ, машинное обучение, финансы, клиенты, данные",
  authors: [{ name: "Sapiens Analytics" }],
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${inter.variable} font-sans antialiased min-h-screen`}>
        <Navbar />
        <main className="relative">
          {children}
        </main>
      </body>
    </html>
  );
}
