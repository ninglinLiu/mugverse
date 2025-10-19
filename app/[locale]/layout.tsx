import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";
import { CartProvider } from "@/components/cart/CartProvider";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "MugVerse - 日本の職人によるセラミックコーヒーカップ",
  description: "京都の伝統技術と現代デザインが融合した、特別な一杯のための器。日本の職人による手作りのセラミックコーヒーカップ。",
  keywords: "コーヒーカップ, セラミック, 日本の職人, 京都, 手作り, マグカップ",
  authors: [{ name: "MugVerse" }],
  openGraph: {
    title: "MugVerse - 日本の職人によるセラミックコーヒーカップ",
    description: "京都の伝統技術と現代デザインが融合した、特別な一杯のための器。",
    type: "website",
    locale: "ja_JP",
    siteName: "MugVerse",
  },
};

const locales = ['ja'];

export default async function LocaleLayout({
  children,
  params: { locale }
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  // Validate that the incoming `locale` parameter is valid
  if (!locales.includes(locale)) {
    notFound();
  }

  // Providing all messages to the client
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        <CartProvider locale={locale}>
          <NextIntlClientProvider messages={messages}>
            <Header locale={locale} />
            <main className="min-h-screen">{children}</main>
            <Footer locale={locale} />
            <CookieConsent />
          </NextIntlClientProvider>
        </CartProvider>
      </body>
    </html>
  );
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}


