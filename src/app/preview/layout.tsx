import type { Metadata } from "next";
import { Overpass, Overpass_Mono } from "next/font/google";

const overpass = Overpass({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});

const overpassMono = Overpass_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-machine",
});

export const metadata: Metadata = {
  title: "Design preview",
  robots: { index: false, follow: false },
};

export default function PreviewLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className={`${overpass.variable} ${overpassMono.variable}`}>
      {children}
    </div>
  );
}
