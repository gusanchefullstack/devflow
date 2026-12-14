import type { Metadata } from "next";
import localFont from "next/font/local";
import { SessionProvider } from "next-auth/react";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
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
  // No server session read here: with Cache Components, awaiting auth() in the root layout
  // blocks prerendering of every route. SessionProvider fetches the session on the client,
  // and Server Components call auth() themselves inside a <Suspense> boundary.
  return (
    <html
      suppressHydrationWarning
      lang="en"
      className={cn("h-full", "antialiased", inter.variable, spaceGrotesk.variable, "font-sans")}
    >
      <body className="background-light850_dark100 flex min-h-full flex-col">
        <SessionProvider>
          <Providers>
            {children}
            <Toaster richColors position="top-center" />
          </Providers>
        </SessionProvider>
      </body>
    </html>
  );
}
