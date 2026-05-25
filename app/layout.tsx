import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Husse · Operations Cockpit",
  description: "Daily operations across the Husse store network — built by Scandiweb.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
