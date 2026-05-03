import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "InvoiceGuard – Predict Late Payments Before They Happen",
  description: "Analyzes client payment history to predict which invoices will be paid late. Get ahead of cash flow problems with AI-powered insights."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="5ced15e1-6c6b-4f58-977c-c0888261be70"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
