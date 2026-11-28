import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "«Кинозал» — Микро-кинотеатр и киноклуб в особняке 1894 года",
  description:
    "1 зал на 40 бархатных мест, плёночный проектор Kinoton FP30D (35 мм), кураторские показы, ежемесячный «Скрытый сеанс» и киноклуб после каждого фильма в Кривоколенном переулке.",
  keywords: [
    "кинотеатр 35мм",
    "киноклуб москва",
    "скрытый сеанс",
    "микро-кинотеатр",
    "кинозал особняк",
    "авторское кино",
    "пленочный показ",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="dark scroll-smooth">
      <body
        className={`${cormorant.variable} ${montserrat.variable} ${jetbrainsMono.variable} font-sans bg-cinema-black text-cinema-cream antialiased selection:bg-cinema-wine selection:text-cinema-cream`}
      >
        {children}
      </body>
    </html>
  );
}
