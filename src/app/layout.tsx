import type { Metadata } from "next";
import "./globals.css";
import React from "react";


export const metadata: Metadata = {
  title: "Webzi",
  description: "Empower your blockchain and Web3 agency's online presence with Webzi, a sleek single-page template designed for innovators. Showcase your services, tokens and NFT with modern aesthetics, smooth animations, and responsive design perfect for  clients.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`antialiased bg-[#151515] font-[Parkinsans] text-white`}
      >
        {children}
      </body>
    </html>
  );
}
