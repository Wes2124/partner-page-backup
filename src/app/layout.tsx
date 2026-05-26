import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mauritius Helicopter Limited | Partner Page",
  description:
    "Over 35 years of excellence in the sky. Experienced pilots, secure flights, and unforgettable views of Mauritius.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-white text-gray-900">{children}</body>
    </html>
  );
}
