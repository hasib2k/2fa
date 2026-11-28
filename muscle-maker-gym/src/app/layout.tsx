import type { Metadata, Viewport } from "next";
import { Russo_One, Urbanist } from "next/font/google";
import "./globals.css";

const head = Russo_One({ variable: "--font-head", weight: "400", subsets: ["latin"], display: "swap" });
const body = Urbanist({ variable: "--font-body", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Muscle Maker Gym | Middle Badda, Dhaka",
  description:
    "Muscle Maker Gym on Progoti Soroni, Middle Badda: certified trainers, personal training, bodybuilding, cardio, Zumba and nutrition guidance. Open 7 AM to 11 PM. Rated 4.9 by 1,350 members on Google.",
  icons: { icon: "/gym/logo.png" },
  openGraph: {
    title: "Muscle Maker Gym | Middle Badda, Dhaka",
    description: "Making Badda stronger since 2021. Rated 4.9 on Google by 1,350 members.",
    images: ["/gym/cardio-room.jpg"],
  },
};

export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${head.variable} ${body.variable} antialiased`}>{children}</body>
    </html>
  );
}
