import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dirty Turf Academy",
  description: "Learn how to start and run a professional turf cleaning business using the exact system behind Arizona's #1 turf cleaning company.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
