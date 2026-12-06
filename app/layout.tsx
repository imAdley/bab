import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Build a Bot — Your Server. Your Rules.",
  description: "One bot. The modules you want. Everything managed from one place.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
