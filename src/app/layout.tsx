import type { Metadata, Viewport } from "next";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Braverse — My Little Universe. | Brajraj Singh Chundawat",
  description:
    "Braverse is Brajraj Singh Chundawat's personal digital universe — a whimsical, macOS-inspired interactive developer portfolio from Jaipur, Rajasthan, India.",
  keywords: [
    "Braverse",
    "My Little Universe",
    "Brajraj Singh Chundawat",
    "Developer Portfolio",
    "Full Stack Developer",
    "Next.js",
    "React",
    "Jaipur",
  ],
  authors: [{ name: "Brajraj Singh Chundawat" }],
  openGraph: {
    title: "Braverse — My Little Universe.",
    description:
      "Step into Brajraj Singh Chundawat's personal digital universe: projects, skills, experience, resume, and retro terminal.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f3e8f6",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${fraunces.variable} ${geistMono.variable} bg-[#f5ebf7] font-sans text-[#2e2240] antialiased overflow-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
