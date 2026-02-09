import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";




const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Riyo – Web & App Developer Portfolio",
  description:
    "Riyo – I build modern websites, AI powered apps and digital products like OnJiffy & MinLinker using Next.js, React and Tailwind CSS.",

  keywords: [
    "Riyo portfolio",
    "web developer india",
    "next js developer",
    "react developer",
    "app developer",
    "OnJiffy",
    "MinLinker",
  ],

  authors: [{ name: "Riyo" }],

  openGraph: {
    title: "Riyo – Developer Portfolio",
    description: "Modern websites & apps builder – Next.js, React, AI tools",
    url: "https://www.onjiffy.com/",
    type: "website",
    images: [
      {
        url: "/riyo.png",
        width: 1200,
        height: 630,
        alt: "Riyo Portfolio",
      },
    ],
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
      <Navbar />

        {children}
      <Footer/>

      </body>
    </html>
  );
}
