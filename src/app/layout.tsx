import type { Metadata } from 'next'
import { Geist, Geist_Mono, Noto_Serif_SC, Noto_Sans_SC } from 'next/font/google'
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

const notoSerifSC = Noto_Serif_SC({
  variable: "--font-noto-serif-sc",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  display: "swap",
  preload: false,
})

const notoSansSC = Noto_Sans_SC({
  variable: "--font-noto-sans-sc",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
  preload: false,
})

const SITE_URL = "https://www.yksit.com"
const SITE_NAME = "源筠昇智慧科技"
const SITE_NAME_EN = "YKS Intelligence Technology"
const DESCRIPTION =
  "源筠昇智慧科技（YKS Intelligence Technology）专注企业电子化转型、AI 智能化升级与 IT 咨询服务。以水木之火，燃点企业智能基因；源起微光，筠承万象。"
const KEYWORDS = [
  "源筠昇智慧科技",
  "YKS Intelligence Technology",
  "YKS",
  "企业电子化",
  "数字化转型",
  "AI 智能化",
  "人工智能",
  "IT 咨询",
  "企业智能化",
  "智能基因",
]

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | ${SITE_NAME_EN} — 企业电子化 · AI 智能化 · IT 咨询`,
    template: `%s | ${SITE_NAME}`,
  },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: KEYWORDS,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Information Technology",
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/YKS.webp", type: "image/webp" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/YKS.webp" }],
    shortcut: ["/YKS.webp"],
  },
  openGraph: {
    type: "website",
    locale: "zh_CN",
    alternateLocale: ["en_US"],
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | ${SITE_NAME_EN}`,
    description: DESCRIPTION,
    images: [
      {
        url: "/YKS.webp",
        width: 1276,
        height: 1280,
        alt: `${SITE_NAME} 标志`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | ${SITE_NAME_EN}`,
    description: DESCRIPTION,
    images: ["/YKS.webp"],
  },
  other: {
    "format-detection": "telephone=no",
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  alternateName: SITE_NAME_EN,
  url: SITE_URL,
  logo: `${SITE_URL}/YKS.webp`,
  image: `${SITE_URL}/YKS.webp`,
  description:
    "源筠昇智慧科技专注企业电子化转型、AI 智能化升级与 IT 咨询服务，以水木之火燃点企业智能基因。",
  slogan: "源起微光，筠承万象",
  email: "contact@yksit.com",
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: "contact@yksit.com",
      availableLanguage: ["Chinese", "English"],
    },
  ],
  areaServed: "Worldwide",
  knowsAbout: [
    "企业电子化",
    "数字化转型",
    "人工智能",
    "AI 智能化",
    "IT 咨询",
    "企业智能化",
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${notoSerifSC.variable} ${notoSansSC.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  )
}
