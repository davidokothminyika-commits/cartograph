import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { getRequiredEnv } from "@/lib/env";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cartograph",
  description: "A map of a repository, drawn from what the parser found.",
};

const themeScript = `
(function () {
  try {
    var stored = window.localStorage.getItem("cartograph-theme");
    if (stored === "light" || stored === "dark" || stored === "system") {
      document.documentElement.setAttribute("data-theme", stored);
    }
  } catch (_) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      data-theme="system"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <ClerkProvider
          publishableKey={getRequiredEnv("NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY")}
          signInUrl={getRequiredEnv("NEXT_PUBLIC_CLERK_SIGN_IN_URL")}
          signUpUrl={getRequiredEnv("NEXT_PUBLIC_CLERK_SIGN_UP_URL")}
        >
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
