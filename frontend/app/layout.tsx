import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import localFont from "next/font/local";

import { siteUrl } from "@/lib/site/site-url";
import { profile } from "@/lib/content/portfolio";
import "./globals.css";

// Fontes guardadas no projeto (app/fonts) para o build não depender do Google Fonts.
const fredoka = localFont({
  src: "./fonts/fredoka.woff2",
  weight: "300 700",
  variable: "--font-display",
  display: "swap"
});
const caveat = localFont({
  src: "./fonts/caveat.woff2",
  weight: "400 700",
  variable: "--font-script",
  display: "swap"
});
const serif = localFont({
  src: [
    { path: "./fonts/dm-serif-display.woff2", weight: "400", style: "normal" },
    { path: "./fonts/dm-serif-display-italic.woff2", weight: "400", style: "italic" }
  ],
  variable: "--font-serif",
  display: "swap"
});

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
    <html lang="pt-BR">
      <body className={`${GeistSans.variable} ${GeistMono.variable} ${fredoka.variable} ${caveat.variable} ${serif.variable}`}>
        {children}
      </body>
    </html>
  );
}
