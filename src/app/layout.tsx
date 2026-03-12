import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "use-neo | People Onboarding & Booking Platform",
  description:
    "A modern platform to onboard people, manage bookings, and maintain rich profiles — all in one place.",
  keywords: ["onboarding", "booking", "people management", "profiles"],
  authors: [{ name: "use-neo" }],
  openGraph: {
    title: "use-neo | People Onboarding & Booking Platform",
    description: "Onboard, book, and manage people effortlessly.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-neo-bg text-neo-text antialiased">
        {children}
      </body>
    </html>
  );
}
