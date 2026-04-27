import type { Metadata } from "next";
import { Outfit, Geist_Mono } from "next/font/google";
import ThemeProvider from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://merlin-delor.dev"),
  title: "Merlin De L'Or Akenmoe | Full-Stack Developer Portfolio",
  description:
    "Personal portfolio of Merlin De L'Or Akenmoe – a Full-Stack MERN & ASP.NET Developer specializing in scalable web applications, real-time systems, and cloud deployments.",
  keywords: [
    "Merlin De L'Or Akenmoe",
    "Full-Stack Developer",
    "MERN",
    "ASP.NET",
    "Portfolio",
    "Web Developer",
    "React",
    "Node.js",
  ],
  authors: [{ name: "Merlin De L'Or Akenmoe" }],
  openGraph: {
    title: "Merlin De L'Or Akenmoe | Full-Stack Developer",
    description:
      "Explore the portfolio of Merlin De L'Or Akenmoe – building performant, scalable web applications.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Merlin De L'Or Akenmoe | Full-Stack Developer",
    description:
      "Explore the portfolio of Merlin De L'Or Akenmoe – building performant, scalable web applications.",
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
      className={`${outfit.variable} ${geistMono.variable} h-full`}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col antialiased">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
