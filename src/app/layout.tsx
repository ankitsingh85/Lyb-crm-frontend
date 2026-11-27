import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "LybCRM — AI-Powered CRM", template: "%s | LybCRM" },
  description: "Capture leads, automate follow-ups, manage your team and close more deals with LybCRM.",
  referrer: "no-referrer",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
