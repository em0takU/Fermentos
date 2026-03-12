import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { MenuSection } from '@/components/menu-section'
import { CombosSection } from '@/components/combos-section'
import { ProcesoSection } from '@/components/proceso-section'
import { AboutSection } from '@/components/about-section'
import { Footer } from '@/components/footer'
import { CartDrawer } from '@/components/cart-drawer'

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <MenuSection />
      <CombosSection />
      <ProcesoSection />
      <AboutSection />
      <Footer />
      <CartDrawer />
    </main>
  )
}
