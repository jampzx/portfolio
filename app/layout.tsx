import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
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
  title: "Jay Arvie C. Mendoza | Full-stack Developer",
  description:
    "Full-stack developer specializing in system migrations, performance optimization, and real-time applications. Experienced in Next.js, Flutter, Laravel, and building high-traffic ticketing and POS systems.",
  keywords: [
    "Full-stack Developer",
    "Next.js Developer",
    "Flutter Developer",
    "Laravel",
    "PHP Developer",
    "React",
    "TypeScript",
    "Web Developer",
    "Mobile Developer",
    "Philippines",
  ],
  authors: [{ name: "Jay Arvie C. Mendoza" }],
  creator: "Jay Arvie C. Mendoza",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Jay Arvie C. Mendoza | Full-stack Developer",
    description:
      "Full-stack developer specializing in system migrations, performance optimization, and real-time applications.",
    siteName: "Jay Arvie Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jay Arvie C. Mendoza | Full-stack Developer",
    description:
      "Full-stack developer specializing in system migrations, performance optimization, and real-time applications.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('theme') || 'system';
                const root = document.documentElement;
                root.classList.remove('light', 'dark');
                if (theme === 'system') {
                  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  root.classList.add(systemDark ? 'dark' : 'light');
                } else {
                  root.classList.add(theme);
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
