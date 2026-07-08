import type { Metadata } from "next";
import "./globals.css";
import RetaChatWidget from "@/components/RetaChatWidget";

export const metadata: Metadata = {
  title: "GoodbyeQ — Let's value time, yours and ours.",
  description: "WhatsApp-based queue-free slot booking for local businesses in India. No app downloads, no waiting. Just book via WhatsApp.",
  keywords: "slot booking, queue management, WhatsApp booking, Jaipur, Tier 2 cities, barber appointment, clinic booking",
  openGraph: {
    title: "GoodbyeQ — Let's value time, yours and ours.",
    description: "WhatsApp-based queue-free slot booking for local businesses in India.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-[#FAF6EE] text-[#1F2A22]">
        {children}
        <RetaChatWidget />
      </body>
    </html>
  );
}
