import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/navigation/Navbar";
import { Providers } from "@/context/Theme";
import { cn } from "@/lib/utils";


const inter = localFont({
  src: [
    { path: "./fonts/Inter-Variable.ttf", weight: "100 900", style: "normal" },
    { path: "./fonts/Inter-Italic-Variable.ttf", weight: "100 900", style: "italic" },
  ],
  variable: "--font-inter-sans",
  display: "swap",
});

const spaceGrotesk = localFont({
  src: "./fonts/SpaceGrotesk-Variable.ttf",
  weight: "300 700",
  style: "normal",
  variable: "--font-space-grotesk-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dev Overflow",
  description:
    "A community-driven platform for asking and answering programming questions. Get help, share knowledge, and collaborate with developers from around the world. Explore topics in web development, mobile app development, algorithms, data structures, and more.",
  icons: {
    icon: "/images/site-logo.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      className={cn("h-full", "antialiased", inter.variable, spaceGrotesk.variable, "font-sans")}
    >
      <body className="background-light850_dark100 flex min-h-full flex-col">
        <Providers>
          <Navbar />
          <main className="flex-1 pt-28">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
