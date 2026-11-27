import type { Metadata } from "next";
import "./globals.css";

// No next/font/google here: it downloads fonts at build time, so the build fails
// without network (Codex sandbox, venue wifi). For a custom font, put its .woff2
// in app/fonts/ and load it with next/font/local.

export const metadata: Metadata = {
  title: "Hackathon prototype",
  description: "Built with agentic-hack-kit",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
