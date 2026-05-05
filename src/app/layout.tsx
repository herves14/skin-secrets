import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import CartDrawer from '@/components/layout/CartDrawer'
import PromoBar from '@/components/layout/PromoBar'
import Footer from '@/components/layout/Footer'
import { SessionProvider } from '@/components/SessionProvider'
import { SITE_CONFIG } from '@/config/site' // Import de ta configuration

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.name} • Soins Naturels pour toutes les nuances de peaux`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description || 'Marque de cosmétiques avec une approche inédite des soins de la peau.',
  icons: {
    icon: '/favicon.ico', // Assure-toi d'avoir un favicon Brillance Skin
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <SessionProvider>
          <PromoBar />
          <Navbar />
          <CartDrawer />
          <main>{children}</main>
          <Footer />
        </SessionProvider>
      </body>
    </html>
  )
}