import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { defaultLocale } from "@/i18n/config";
import { getHomePage } from "@/lib/cms";
import "./globals.css";

export const generateMetadata = async (): Promise<Metadata> => {
  const { meta } = await getHomePage(defaultLocale);
  return {
    title: meta.title,
    description: meta.description,
    robots: { index: false, follow: false }, // development build: keep out of search engines
  };
};

export const viewport: Viewport = {
  themeColor: "#07090c",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={defaultLocale} className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="bg-ink text-fg min-h-dvh">{children}</body>
    </html>
  );
}
