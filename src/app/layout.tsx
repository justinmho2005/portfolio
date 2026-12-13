import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Justin Ho | Computer Engineering",
  description:
    "Personal portfolio of Justin Ho — Computer Engineering projects, experience, and education.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.variable}>
        <a className="skip-link" href="#main-content">Skip to content</a>
        {children}
        <footer className="footer">© 2026 Justin Ho</footer>
      </body>
    </html>
  );
}
