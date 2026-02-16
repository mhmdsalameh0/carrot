import logo from '@/assets/images/icon1.svg'
import type { Metadata } from 'next'

import '@/assets/css/materialdesignicons.min.css'
import 'aos/dist/aos.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'swiper/css'

import '@/assets/scss/style.scss'
import AosWrapper from '@/components/AosWrapper'
import BackToTop from '@/components/BackToTop'
import Footer from '@/components/layout/Footer'
import Header from '@/components/layout/Header'
import Preloader from '@/components/Preloader'

export const metadata: Metadata = {
  title: 'Carrot',
  icons: {
    icon: logo.src,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}var d=document.documentElement;d.classList.remove('theme-light','theme-dark');d.classList.add('theme-'+t);}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        <Preloader />
        <Header />
        <main>{children}</main>
        <Footer />
        <AosWrapper />
        <BackToTop />
      </body>
    </html>
  )
}
