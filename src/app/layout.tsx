import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "ERROFIX | Apple Device Repair & Troubleshooting in Bauchi",
    template: "%s | ERROFIX",
  },
  description:
    "ERROFIX provides professional Apple device troubleshooting, iPhone software repair, iCloud support, boot loop recovery, diagnostics and hardware repair services in Bauchi, Nigeria.",
  keywords: [
    "ERROFIX",
    "iPhone repair Bauchi",
    "Apple device repair Nigeria",
    "iPhone software repair",
    "iCloud support Bauchi",
    "iOS troubleshooting",
    "iPhone diagnostics",
    "Apple device support",
    "iPad repair Bauchi",
    "MacBook troubleshooting",
  ],
  applicationName: "ERROFIX",
  metadataBase: new URL("https://errofix.com"),
  openGraph: {
    title: "ERROFIX | Apple Device Troubleshooting Specialists",
    description:
      "Professional Apple device troubleshooting and software repair support in Bauchi, Nigeria.",
    siteName: "ERROFIX",
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ERROFIX | Apple Device Support",
    description:
      "Your trusted Apple device troubleshooting and software repair specialist.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
