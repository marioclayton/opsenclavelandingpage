import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ops Enclave - Run Your Business. Not Your Paperwork.",
  description: "Smart, lightweight operations hub for contractors and cleaning companies. Manage leads, build estimates, track vendor documents in one place.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
