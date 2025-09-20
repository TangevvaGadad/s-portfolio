import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Swaroop Salian - Web Developer | GenAI & DevOps | Full Stack Developer",
  description: "Portfolio of Swaroop Salian - Web Developer specializing in React, Next.js, Node.js, and blockchain technologies. Based in Moodbidri, Karnataka, India.",
  keywords: "Swaroop Salian, Web Developer, Full Stack Developer, React, Next.js, Node.js, Blockchain, Portfolio",
  authors: [{ name: "Swaroop Salian" }],
  openGraph: {
    title: "Swaroop Salian - Web Developer Portfolio",
    description: "Portfolio showcasing web development projects and skills",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
