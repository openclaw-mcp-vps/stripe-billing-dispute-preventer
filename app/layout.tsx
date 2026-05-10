import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stripe Billing Dispute Preventer — Stop Chargebacks Before They Happen",
  description: "Monitor transaction patterns and customer behavior to identify high-risk payments and trigger proactive outreach. Prevent Stripe chargebacks automatically."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="307715f0-0ea9-4200-b577-a27a2f89a3ca"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
