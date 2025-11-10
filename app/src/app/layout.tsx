import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Agentic Consulting Lab | 地方企業のためのAI導入プロセス",
  description:
    "心理学と哲学に基づいたAIコンサルティングで、地方中小企業の課題に既存モデルを組み合わせて解決する実践的アプローチを提供します。",
  openGraph: {
    title: "Agentic Consulting Lab",
    description:
      "行動経済学・Cialdini・Fogg行動モデルなど人間のアルゴリズムに基づくAI導入支援。",
    type: "website",
    locale: "ja_JP",
  },
  alternates: {
    canonical: "https://agentic-f027f216.vercel.app",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
