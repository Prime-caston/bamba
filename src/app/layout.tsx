import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bamba — Visual Design",
  description:
    "Selected graphic design, campaign, identity, and typography work by Bamba.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
