import type { Metadata, Viewport } from "next";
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
  title: "BrajOS — Developer Edition | Brajraj Singh Chundawat",
  description:
    "Interactive macOS-inspired developer portfolio operating system for Brajraj Singh Chundawat, Computer Science Engineering student from Jaipur, Rajasthan, India.",
  keywords: [
    "BrajOS",
    "Brajraj Singh Chundawat",
    "Developer Portfolio",
    "Full Stack Developer",
    "Next.js",
    "React",
    "Jaipur",
  ],
  authors: [{ name: "Brajraj Singh Chundawat" }],
  openGraph: {
    title: "BrajOS — Developer Edition",
    description:
      "Explore Brajraj Singh Chundawat's projects, skills, experience, resume, and interactive terminal inside a browser-based operating system.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#09090d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-[#09090d] font-sans text-white antialiased overflow-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
