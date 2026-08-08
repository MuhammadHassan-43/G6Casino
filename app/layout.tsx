import type React from 'react'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { headers } from 'next/headers'
import ContextProvider from '@/context'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: "G6Casino – The Official Coin of the Underground Gaming World",
  description:
    "Enter the G6Casino metaverse — a blockchain-powered, GTA-inspired casino world where $G6C fuels high-stakes gambling, tournaments, and a player-driven economy.",
  icons: {
    icon: [
      { url: "/images/favicon.png", type: "image/png", sizes: "50x50" },
    ],
  },
  openGraph: {
    title: "G6Casino – The Official Coin of the Underground Gaming World",
    description:
      "Step into the blockchain-powered GTA-style metaverse of G6Casino where $G6C drives the thrill of gambling, tournaments, and a player-owned economy.",
    url: "https://g6crypto.com",
    siteName: "G6Casino",
    images: [
      {
        url: "/images/poker-dealer.webp", // Your custom preview image
        width: 1024,
        height: 1536,
        alt: "G6Casino Metaverse Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "G6Casino – The Official Coin of the Underground Gaming World",
    description:
      "Join the underground metaverse casino powered by blockchain. Play, earn, and own with $G6C.",
    images: ["/images/poker-dealer.webp"], // Same image as above
  },
};


export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const headersList = await headers()
  const cookies = headersList.get('cookie')

  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/images/favicon.png" type="image/png" sizes="50x50" />
      </head>
      <body className={inter.className}>
        <ContextProvider cookies={cookies}>{children}</ContextProvider>
      </body>
    </html>
  )
}
