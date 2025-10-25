import { HeaderSimple } from "@/components/header-simple"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { ProductShowcase } from "@/components/product-showcase"
import { Categories } from "@/components/categories"
import { Gallery } from "@/components/gallery"
import { Stats } from "@/components/stats"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <HeaderSimple />
      <Hero />
      <Features />
      <ProductShowcase />
      <Categories />
      <Gallery />
      <Stats />
      <Footer />
    </main>
  )
}
