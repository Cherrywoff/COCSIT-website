import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import HeaderFooterWrapper from "@/components/HeaderFooterWrapper";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "COCSIT Latur | College of Computer Science & Information Technology",
  description: "Official portal of College of Computer Science and Information Technology (COCSIT), Latur. Affiliated with SRTMUN, Re-accredited with NAAC B+ Grade. Providing premium degree education in Computer Applications (BCA), Software Engineering, Management (BBA/MBA), and Biotechnology.",
  keywords: ["COCSIT Latur", "College of Computer Science Latur", "BCA College Latur", "Biotechnology College Latur", "MBA College Latur", "Best IT College in SRTMUN", "Royal Education Society Latur"],
  authors: [{ name: "COCSIT IT Team" }],
  openGraph: {
    title: "COCSIT Latur | College of Computer Science & Information Technology",
    description: "Empowering Minds, Shaping Futures. Pioneer IT & Biotechnology institution in Maharashtra.",
    url: "https://www.cocsit.org.in",
    siteName: "COCSIT Latur",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-brand-obsidian text-zinc-100 font-sans">
        <HeaderFooterWrapper>
          {children}
        </HeaderFooterWrapper>
      </body>
    </html>
  );
}
