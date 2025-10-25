import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function ExamplesPage() {
  const shops = [
    {
      name: "Endle Home Goods",
      category: "Home",
      badge: "Staff Pick",
      description: "Beautiful home decor and accessories",
      url: "#",
    },
    {
      name: "Ethereal Ears",
      category: "Jewelry",
      badge: "Staff Pick",
      description: "Handcrafted jewelry pieces",
      url: "#",
    },
    {
      name: "RODA",
      category: "Clothing & Accessories",
      badge: "Print",
      description: "Contemporary fashion designs",
      url: "#",
    },
    {
      name: "Pink Bike Ralph",
      category: "Clothing & Accessories",
      badge: "Print",
      description: "Unique apparel and accessories",
      url: "#",
    },
    {
      name: "Favorite Vegetable",
      category: "Clothing & Accessories",
      badge: "Staff Pick",
      description: "Sustainable fashion brand",
      url: "#",
    },
    {
      name: "Bee Illustrates",
      category: "Print",
      badge: "Staff Pick",
      description: "Original illustrations and prints",
      url: "#",
    },
  ]

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />
      <div className="flex-1 px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold text-center text-foreground mb-4">Get Inspired</h1>
          <p className="text-center text-muted-foreground mb-16 text-lg">
            Explore real Big Cartel stores and see what's possible
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {shops.map((shop, index) => (
              <Link key={index} href={shop.url}>
                <div className="bg-muted rounded-2xl p-8 border border-border hover:shadow-lg transition cursor-pointer h-full">
                  <div className="mb-4">
                    <span className="inline-block bg-primary text-white text-xs px-3 py-1 rounded-full mb-2">
                      {shop.badge}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{shop.name}</h3>
                  <p className="text-muted-foreground mb-4">{shop.category}</p>
                  <p className="text-sm text-muted-foreground">{shop.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
