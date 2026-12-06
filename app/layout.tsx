import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Build a Bot — Make Space for More",
  description: "A modular toolkit for the communities you bring to life.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
