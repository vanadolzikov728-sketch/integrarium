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
  title: "Интеграрий — формулы, интегралы, пределы и функции",
  description:
    "Тренажёр формул, методов интегрирования, пределов и исследования функций: теория и практика по вузовским сборникам.",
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
