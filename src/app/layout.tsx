import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

const spaceGrotesk = localFont({
  src: "../../public/fonts/novara-display.ttf",
  variable: "--font-space-grotesk",
  display: "swap",
});
const manrope = localFont({
  src: "../../public/fonts/novara-body.ttf",
  variable: "--font-manrope",
  display: "swap",
});
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
const socialImage = siteUrl ? ["/opengraph-image"] : undefined;

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: "NOVARA Studio | Creative Design & Digital Experiences",
  description:
    "NOVARA Studio is a creative digital agency concept showcasing UI/UX design, web development, brand identity, and meaningful digital experiences.",
  applicationName: "NOVARA Studio",
  alternates: siteUrl ? { canonical: "/" } : undefined,
  openGraph: {
    title: "NOVARA Studio | Creative Design & Digital Experiences",
    description:
      "An independent creative digital agency for ideas with a point of view.",
    type: "website",
    images: socialImage,
  },
  twitter: {
    card: "summary_large_image",
    title: "NOVARA Studio | Creative Design & Digital Experiences",
    description:
      "An independent creative digital agency for ideas with a point of view.",
    images: socialImage,
  },
  robots: { index: true, follow: true },
  icons: { icon: "/icons/favicon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${spaceGrotesk.variable} ${manrope.variable}`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
