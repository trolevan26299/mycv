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
  title: "Le Van Tro | Fullstack & DevOps Engineer",
  description:
    "Fullstack Developer with 5+ years of experience building scalable product systems. Specializing in NestJS, Kubernetes, Terraform, and Next.js.",
  keywords: [
    "Fullstack Developer",
    "DevOps Engineer",
    "NestJS",
    "Kubernetes",
    "Terraform",
    "Next.js",
    "System Architecture",
  ],
  authors: [{ name: "Le Van Tro" }],
  openGraph: {
    title: "Le Van Tro | Fullstack & DevOps Engineer",
    description:
      "Fullstack Developer with 5+ years of experience building scalable product systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
