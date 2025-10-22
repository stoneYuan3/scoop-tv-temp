import { DraftAlert } from "@/components/misc/DraftAlert"
import type { Metadata } from "next"
import type { ReactNode } from "react"
import Head from 'next/head';
import { Montserrat, Lato } from 'next/font/google'
import localFont from 'next/font/local'

import "@/styles/globals.css"

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-montserrat',
})

const lato = Lato({
  subsets: ['latin'],
  weight: ['100', '300', '400', '700', '900'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-lato',
})

// const brushScript = localFont({
//   src: '../public/fonts/brush-script-mt-regular.ttf',
//   display: 'swap',
//   variable: '--font-brush-script',
// })

export const metadata: Metadata = {
  title: {
    default: "The Scoop On Port Alberni",
    template: "%s | The Scoop On Port Alberni",
  },
  description: "The Scoop On Port Alberni",
  icons: {
    icon: "/fav.svg",
  },
}

export default function RootLayout({
  // Layouts must accept a children prop.
  // This will be populated with nested layouts or pages
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="en" className={`${montserrat.variable} ${lato.variable}`}>
      <Head>
        <title>The Scoop On Port Alberni</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta charSet="UTF-8" />
      </Head>
      <body>
        <DraftAlert />
        <div>
          <main>{children}</main>
        </div>
      </body>
    </html>
  )
}
