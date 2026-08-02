import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { getSettings } from "@/lib/data";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export async function generateMetadata(): Promise<Metadata> { const settings = await getSettings(); return { title: { default: settings.seo.title, template: `%s | ${settings.websiteName}` }, description: settings.seo.description, metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"), openGraph: { title: settings.seo.title, description: settings.seo.description, type: "website", images: settings.seo.ogImage ? [settings.seo.ogImage] : [] }, twitter: { card: "summary_large_image", title: settings.seo.title, description: settings.seo.description } }; }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}><body className="min-h-full"><ThemeProvider>{children}</ThemeProvider></body></html>; }
