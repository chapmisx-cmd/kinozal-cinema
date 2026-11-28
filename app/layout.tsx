import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import "./globals.css";

export const metadata: Metadata = {
  title: "Студия тренировок «Опора» | Групповые занятия на два зала",
  description:
    "Студия групповых и персональных тренировок на Полянке: Светлый зал (йога, пилатес, стретчинг, барре) и Силовой зал (HIIT, TRX, сила). До 6-8 человек в группе, без пафоса и без звонков менеджеров.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className="bg-background text-foreground font-sans antialiased min-h-screen flex flex-col selection:bg-sage-500/20 selection:text-sage-900">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
