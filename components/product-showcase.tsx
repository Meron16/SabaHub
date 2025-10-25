"use client"

import { useState } from "react"
import { ShoppingCart, Heart } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Rating } from "./rating"
import { Reviews } from "./reviews"

export function ProductShowcase() {
  const { toast } = useToast()
  const [cart, setCart] = useState<string[]>([])
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null)
  const [reviews, setReviews] = useState([
    {
      id: '1',
      userId: 'user1',
      userName: 'Alemayehu T.',
      rating: 5,
      comment: 'Excellent quality pottery! The traditional design is beautiful and the craftsmanship is outstanding.',
      date: '2024-01-15',
      helpful: 12,
      notHelpful: 0
    },
    {
      id: '2',
      userId: 'user2',
      userName: 'Meseret K.',
      rating: 4,
      comment: 'Very nice piece, arrived in perfect condition. The seller was very helpful with shipping.',
      date: '2024-01-10',
      helpful: 8,
      notHelpful: 1
    }
  ])

  const products = [
    {
      id: "1",
      name: "Traditional Clay Pottery Set",
      price: 1500,
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/OIP%20%284%29-9XrIh3HTwSiQie27dyudg8V5ahmGeK.webp",
      category: "Pottery",
      features: ["Handcrafted clay", "Traditional design", "Food-safe", "Set of 3 pieces"],
      artisan: "Abebe Pottery Studio",
      rating: 4.5,
      totalRatings: 12,
    },
    {
      id: "2",
      name: "Ethiopian Gold Jewelry Set",
      price: 3500,
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/OIP%20%285%29-IatAw7ed0W8O7i74qrPNyAJK4e4Lj9.webp",
      category: "Jewelry",
      features: ["24K Gold plated", "Includes necklace & earrings", "Handmade", "Certificate of authenticity"],
      artisan: "Addis Jewelry Collective",
      rating: 4.8,
      totalRatings: 8,
    },
    {
      id: "3",
      name: "Colorful Woven Baskets",
      price: 800,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download-u7hHi7fxRHmGK6Cwo7Vyaw3uQ9rXlP.webp",
      category: "Baskets",
      features: ["Hand-woven", "Natural fibers", "Eco-friendly", "Perfect for storage"],
      artisan: "Habesha Weavers",
      rating: 4.2,
      totalRatings: 15,
    },
    {
      id: "4",
      name: "Traditional Ethiopian Dress",
      price: 2200,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/OIP-9rehHqLYmtzV8KQS3lq0brDWbGOshR.webp",
      category: "Embroidery",
      features: ["Hand-embroidered", "100% cotton", "Traditional patterns", "One size fits most"],
      artisan: "Addis Embroidery House",
      rating: 4.7,
      totalRatings: 6,
    },
    {
      id: "5",
      name: "Decorative Painted Gourds",
      price: 600,
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/OIP%20%283%29-fdsF35hw4ea0WCbGRK5mnToREYRW1y.webp",
      category: "Home Decor",
      features: ["Hand-painted", "Natural gourds", "Unique designs", "Set of 2"],
      artisan: "Ethiopian Folk Art Studio",
      rating: 4.0,
      totalRatings: 4,
    },
    {
      id: "6",
      name: "Woven Decorative Plates",
      price: 1200,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download-u7hHi7fxRHmGK6Cwo7Vyaw3uQ9rXlP.webp",
      category: "Home Decor",
      features: ["Hand-woven", "Colorful patterns", "Wall-mountable", "Set of 3"],
      artisan: "Habesha Weavers",
      rating: 4.3,
      totalRatings: 9,
    },
  ]

  const handleAddToCart = (product: (typeof products)[0]) => {
    setCart([...cart, product.id])
    toast({
      title: "Added to Cart",
      description: `${product.name} added to your cart for ${product.price} ETB`,
      duration: 3000,
    })
  }

  const handleAddReview = (rating: number, comment: string) => {
    const newReview = {
      id: Date.now().toString(),
      userId: 'current-user',
      userName: 'You',
      rating,
      comment,
      date: new Date().toISOString().split('T')[0],
      helpful: 0,
      notHelpful: 0
    }
    setReviews(prev => [...prev, newReview])
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-foreground mb-4">FEATURED PRODUCTS</h2>
        <p className="text-center text-muted-foreground mb-16">
          Handpicked authentic Ethiopian crafts from talented artisans
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-muted rounded-2xl overflow-hidden border border-border hover:shadow-lg transition"
            >
              <div className="relative h-64 overflow-hidden bg-gray-200">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                  <Heart className="w-5 h-5 text-muted-foreground hover:text-primary cursor-pointer transition" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-1">{product.name}</h3>
                <p className="text-sm text-muted-foreground mb-2">{product.artisan}</p>
                <div className="flex items-center gap-2 mb-3">
                  <Rating rating={product.rating} size="sm" showValue={true} />
                  <span className="text-xs text-muted-foreground">({product.totalRatings} reviews)</span>
                </div>

                <div className="mb-4">
                  <p className="text-sm text-muted-foreground mb-2 font-semibold">Features:</p>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="text-primary">•</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-foreground">{product.price} ETB</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setSelectedProduct(product.id)}
                      className="text-primary hover:text-primary/80 transition text-sm"
                    >
                      Reviews
                    </button>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="bg-primary text-white p-2 rounded-full hover:bg-primary/90 transition"
                    >
                      <ShoppingCart className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Reviews Section */}
        {selectedProduct && (
          <div className="mt-16">
            <Reviews 
              productId={selectedProduct}
              reviews={reviews}
              onAddReview={handleAddReview}
            />
          </div>
        )}
      </div>
    </section>
  )
}
