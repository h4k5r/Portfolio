import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ThemeRegistry from "@/theme/ThemeRegistry";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#0A0B0D",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://hari.engineer"),
  title: "Hariharan Kurathallvar Sriram | Platform Engineer",
  description:
    "Platform Engineer with 4+ years of production experience at UKRI STFC (ISIS Neutron and Muon Source). Kubestronaut (CKA, CKAD, CKS, KCSA, KCNA). Bare-metal Kubernetes, ArgoCD, Cilium, LGTM, OpenTelemetry, HashiCorp Vault.",
  keywords: [
    "Hariharan Sriram",
    "Hariharan Kurathallvar Sriram",
    "Platform Engineer",
    "UKRI STFC",
    "Oxfordshire",
    "Kubernetes",
    "Bare-Metal",
    "Kubeadm",
    "Longhorn",
    "ArgoCD",
    "GitHub Actions ARC",
    "Cilium",
    "eBPF",
    "LGTM Stack",
    "OpenTelemetry",
    "HashiCorp Vault",
    "Kubestronaut",
  ],
  authors: [{ name: "Hariharan Kurathallvar Sriram" }],
  openGraph: {
    title: "Hariharan Kurathallvar Sriram | Platform Engineer",
    description:
      "4+ Years @ UKRI STFC (ISIS) · Kubestronaut (CKA/CKAD/CKS/KCSA/KCNA) · Bare-Metal Kubernetes, ArgoCD, Cilium, LGTM & HashiCorp Vault.",
    url: "https://hari.engineer",
    siteName: "Hariharan Kurathallvar Sriram",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hariharan Kurathallvar Sriram | Platform Engineer",
    description:
      "4+ Years @ UKRI STFC (ISIS) · Kubestronaut · Bare-Metal Kubernetes, ArgoCD, Cilium, LGTM & Vault.",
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
      className={`${geist.variable} ${geistMono.variable}`}
    >
      <body>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
