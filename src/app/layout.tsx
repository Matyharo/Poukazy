import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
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
  title: "Voucher App",
  description: "Manage vouchers with ease",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isLoggedIn = cookies().get("auth")?.value === "1";
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground min-h-screen flex flex-col`}
      >
        <header className="bg-foreground text-background">
          <nav className="container mx-auto flex gap-4 p-4">
            <Link href="/">Home</Link>
            <Link href="/admin">Admin</Link>
            {isLoggedIn ? (
              <form action="/api/logout" method="POST">
                <button className="underline">Logout</button>
              </form>
            ) : (
              <Link href="/login">Login</Link>
            )}
          </nav>
        </header>
        <main className="flex-1 container mx-auto p-4">{children}</main>
        <footer className="bg-foreground/10 text-center p-4 text-sm">
          © 2024 VoucherApp
        </footer>
      </body>
    </html>
  );
}
