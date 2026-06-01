import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "GO VISAS - Fast & Reliable UK Visa Services",
  description:
    "Fast, reliable UK-based visa services for over 50+ destinations worldwide. Expert consultants, secure document handling, and real-time status tracking.",
  keywords: "visa services, UK visa, travel visa, tourist visa, business visa, student visa, visa application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              borderRadius: "var(--radius-lg)",
            },
          }}
          richColors
          closeButton
        />
      </body>
    </html>
  );
}
