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
  metadataBase: new URL("https://www.myintegrarium.ru"),
  title: {
    default: "Интеграрий — формулы, интегралы, пределы и функции",
    template: "%s · Интеграрий",
  },
  description:
    "Тренажёр формул, методов интегрирования, пределов и исследования функций: теория и практика по вузовским сборникам.",
  keywords: [
    "Интеграрий",
    "интегралы",
    "пределы",
    "производные",
    "исследование функции",
    "Демидович",
    "тренажёр математики",
    "методы интегрирования",
  ],
  authors: [{ name: "Integrarium" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: "https://www.myintegrarium.ru/",
    siteName: "Интеграрий",
    title: "Интеграрий — формулы, интегралы, пределы и функции",
    description:
      "Тренажёр формул, методов интегрирования, пределов и исследования функций.",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "Ga9PqMs-j4ozvi1udyc-9GsJK3jngp3L2EZMMMKfAdE",
    yandex: "d73f36208a4d405e",
  },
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
