import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prompt A/B Splitter — Test AI Prompts with Automatic Traffic Splitting",
  description: "Split traffic between multiple prompt versions and track performance metrics automatically. Built for AI product teams."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="17be5943-6f67-44da-9828-3e02bbc2c31f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
