import type { Metadata } from "next";
import { Literata, Manrope } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";

const literata = Literata({
  variable: "--font-display",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Интеграрий — запоминание формул",
  description:
    "Тренажёр формул интегралов и дифференциалов: угадывайте ответ, а ошибки копите в блоке «для запоминания».",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={`${literata.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
