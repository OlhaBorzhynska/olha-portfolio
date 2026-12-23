import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Manrope, Inter } from "next/font/google";
import "../globals.css";
import Header from "@/components/Header/Header";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Olha Borzhynska | Junior Full-Stack Developer",
  description:
    "From the first line of code to full-stack applications — explore my projects, skills, and journey in web development.",
};

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "uk" }];
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;

  if (locale !== "en" && locale !== "uk") {
    notFound();
  }

  return (
    <html lang={locale} className={`${manrope.variable} ${inter.variable}`}>
      <body>
        <Header locale={locale} />
        {children}
      </body>
    </html>
  );
}
