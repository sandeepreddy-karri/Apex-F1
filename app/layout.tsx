import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Condensed, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SoundProvider } from "@/lib/sound";

const body = Barlow({ variable: "--font-body", subsets: ["latin"], weight: ["400", "500", "600"] });
const display = Barlow_Condensed({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "500"] });

export const metadata: Metadata = {
  title: "APEX — Pure Speed. Precision. Passion. | An independent Formula 1 fan experience",
  description:
    "An immersive, independent fan experience exploring Formula 1: the machines, history, drivers, teams, circuits, engineering and the future of racing.",
  keywords: ["Formula 1", "F1", "motorsport", "F1 history", "F1 circuits", "F1 teams", "F1 drivers"],
  openGraph: {
    title: "APEX — An independent Formula 1 fan experience",
    description: "Enter the world of Formula 1 — where milliseconds define legends.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#07070a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable} ${mono.variable} antialiased`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-f1red focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <SoundProvider>{children}</SoundProvider>
      </body>
    </html>
  );
}
