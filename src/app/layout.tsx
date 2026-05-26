import type { Metadata } from "next";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import CustomCursor from "@/components/ui/CustomCursor";
import Navbar from "@/components/layout/Navbar";
import LoadingScreen from "@/components/ui/LoadingScreen";

export const metadata: Metadata = {
  title: "Srivalli — Creative Developer & AI Explorer",
  description:
    "Portfolio of Srivalli — a creative developer, AI explorer, and student passionate about technology, design, philosophy, and storytelling.",
  keywords: ["portfolio", "developer", "AI", "UI/UX", "Next.js", "TypeScript"],
  authors: [{ name: "Srivalli" }],
  openGraph: {
    title: "Srivalli — Creative Developer & AI Explorer",
    description: "Portfolio showcasing projects, thoughts, and creative work.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <SmoothScrollProvider>
          {/* Subtle noise grain */}
          <div className="noise" aria-hidden="true" />

          <LoadingScreen />
          <CustomCursor />
          <Navbar />

          <main>{children}</main>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
