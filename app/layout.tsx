import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { StructuredData } from "./structured-data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shubham Desai - FrontEnd Developer | Portfolio",
  description: "Skilled in full stack web development, I focus on building quick, user-friendly digital tools. I'm driven by the challenge of simplifying complex tasks into enjoyable user experiences.",
  keywords: ["Frontend Developer", "React Developer", "Next.js Developer", "Web Developer", "Portfolio", "Shubham Desai"],
  authors: [{ name: "Shubham Desai" }],
  creator: "Shubham Desai",
  openGraph: {
    title: "Shubham Desai - FrontEnd Developer",
    description: "Skilled in full stack web development, I focus on building quick, user-friendly digital tools.",
    url: "https://shubhamdesai.dev",
    siteName: "Shubham Desai Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shubham Desai - FrontEnd Developer",
    description: "Skilled in full stack web development, I focus on building quick, user-friendly digital tools.",
  },
  robots: {
    index: true,
    follow: true,
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <StructuredData />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
