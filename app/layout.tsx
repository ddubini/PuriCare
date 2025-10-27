// app/layout.tsx
import type { Metadata } from "next";
import RegisterSW from "./register-sw";

export const metadata: Metadata = {
  title: "PuriCare",
  description: "Blank prototype (PWA enabled)",
  themeColor: "#4F46E5",
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" }
    ],
    apple: [{ url: "/icons/apple-touch-icon.png" }]
  },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif" }}>
        <RegisterSW />
        {children}
      </body>
    </html>
  );
}
