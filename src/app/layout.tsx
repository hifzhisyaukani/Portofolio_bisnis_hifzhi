import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Sora } from "next/font/google";
import "./globals.css";

const heading = Sora({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const body = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Mochammad Hifzhi Syaukani | Portfolio",
  description:
    "Portofolio Mochammad Hifzhi Syaukani - siswa PPLG SMK Wikrama Bogor yang berfokus pada pengembangan perangkat lunak, web, dan solusi digital.",
  keywords: ["Hifzhi", "Portfolio", "PPLG", "Web Developer", "SMK Wikrama Bogor"],
  openGraph: {
    title: "Mochammad Hifzhi Syaukani | Portfolio",
    description: "Portofolio pengembangan perangkat lunak & gim.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${heading.variable} ${body.variable} h-full`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
