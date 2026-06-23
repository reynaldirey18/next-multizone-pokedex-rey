import type { Metadata } from "next";
import Navbar from "@repo/ui/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pokémon Explorer",
  description: "Explore Pokémon and Berries",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
