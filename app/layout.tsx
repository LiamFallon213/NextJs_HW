import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "NextJS Homework",
  description: "Counter, GitHub link, and Store components built with NextJS",
};

// The root layout wraps every page. The <nav> here appears on all pages.
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <nav className="nav">
          <Link href="/">Home</Link>
          <Link href="/count">Count</Link>
          <Link href="/githublink">GitHub Link</Link>
          <Link href="/store">Store</Link>
        </nav>
        <main className="main">{children}</main>
      </body>
    </html>
  );
}
