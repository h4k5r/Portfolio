import type { Metadata, Viewport } from "next";
import { Syne, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import ThemeRegistry from "@/theme/ThemeRegistry";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
  weight: ["600", "700", "800"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#0B0F19",
};

export const metadata: Metadata = {
  title: "Hariharan Kurathallvar Sriram | Software Engineer",
  description:
    "Versatile Mid-Level Software Engineer at UKRI STFC (ISIS), specializing in full-stack Next.js development, legacy system modernization, and baremetal Kubernetes platform engineering.",
  keywords: [
    "Hariharan Sriram",
    "Hariharan Kurathallvar Sriram",
    "Software Engineer",
    "UKRI STFC",
    "Next.js",
    "React",
    "TypeScript",
    "Kubernetes",
    "Baremetal",
    "DevOps",
    "Java",
    "Spring Boot",
  ],
  authors: [{ name: "Hariharan Kurathallvar Sriram" }],
  openGraph: {
    title: "Hariharan Sriram | Software Engineer",
    description:
      "Mid-Level Software Engineer @ UKRI STFC (ISIS) — Full-Stack Web Development & Baremetal Kubernetes Platform Engineering.",
    url: "https://hari.engineer",
    siteName: "Hariharan Sriram Portfolio",
    locale: "en_GB",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
