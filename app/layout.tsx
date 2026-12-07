import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { Caveat, DM_Serif_Display, Fredoka } from "next/font/google";

import { ThemeProvider } from "@/components/theme-provider";
import { profile } from "@/lib/portfolio";
import "./globals.css";

const fredoka = Fredoka({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display" });
const caveat = Caveat({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-script" });
const serif = DM_Serif_Display({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: `${profile.fullName} | ${profile.role}`,
    template: `%s | ${profile.fullName}`
  },
  description:
    "Portfólio profissional de desenvolvedora Back-End .NET e Java com foco em C#, ASP.NET Core, Java, Spring Boot, APIs REST, bancos de dados relacionais e arquitetura de software.",
  keywords: [
    "Back-End Developer",
    ".NET",
    "C#",
    "ASP.NET Core",
    "Java",
    "Spring Boot",
    "APIs REST",
    "Clean Architecture",
    "SQL",
    "React",
    "TypeScript"
  ],
  authors: [{ name: profile.fullName }],
  creator: profile.fullName,
  openGraph: {
    title: `${profile.fullName} | ${profile.role}`,
    description:
      "Desenvolvedora focada em C#, ASP.NET Core, Java, Spring Boot, APIs REST, bancos de dados relacionais e arquitetura de software.",
    ...(siteUrl ? { url: siteUrl } : {}),
    siteName: `${profile.fullName} Portfolio`,
    images: ["/opengraph-image"],
    locale: "pt_BR",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    images: ["/opengraph-image"],
    title: `${profile.fullName} | ${profile.role}`,
    description:
      "Portfólio profissional com foco em Back-End .NET e Java, arquitetura e APIs."
  },
  ...(siteUrl ? { alternates: { canonical: siteUrl } } : {})
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${GeistSans.variable} ${GeistMono.variable} ${fredoka.variable} ${caveat.variable} ${serif.variable}`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme="dark"
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
