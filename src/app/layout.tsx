import type { Metadata } from "next";
import { Suspense } from "react";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Justin Ho | Computer Engineering",
  description:
    "Personal portfolio of Justin Ho — Computer Engineering projects, experience, and education.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const ThemeTools = process.env.NODE_ENV === "development"
    ? (await import("./components/ThemeTools")).default
    : null;
  const content = (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      {children}
      <footer className="footer">
        <div className="page-shell">© 2026 Justin Ho</div>
      </footer>
    </>
  );

  return (
    <html lang="en">
      <body className={manrope.variable} data-typography="02">
        {ThemeTools ? (
          <Suspense fallback={content}>
            <ThemeTools>{content}</ThemeTools>
          </Suspense>
        ) : content}
      </body>
    </html>
  );
}
