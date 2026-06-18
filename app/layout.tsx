import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ANISEK AI Marketing Manager",
  description: "Generate complete social media marketing packages automatically."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
