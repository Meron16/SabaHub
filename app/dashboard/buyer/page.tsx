"use client"

import { useState } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProtectedRoute } from "@/components/protected-route"
import { Heart, Star, Package, ShoppingBag, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { Rating, RatingModal } from "@/components/rating"
import { MessagingInterface } from "@/components/messaging-interface"
import { useLanguage } from "@/components/language-provider"

interface Order {
  id: number
  productName: string
  seller: string
  price: number
  quantity: number
  date: string
  status: "delivered" | "pending" | "shipped"
  image: string
}

interface SavedProduct {
  id: number
  name: string
  price: number
  seller: string
  image: string
  rating: number
}

export default function BuyerDashboard() {
  const [orders, setOrders] = useState<Order[]>([
    {
      id: 1,
      productName: "Traditional Clay Pot",
      seller: "Abebe Pottery",
      price: 450,
      quantity: 2,
      date: "2024-10-20",
      status: "delivered",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/OIP%20%284%29-9XrIh3HTwSiQie27dyudg8V5ahmGeK.webp",
    },
    {
      id: 2,
      productName: "Gold Jewelry Set",
      seller: "Almaz Jewelry",
      price: 2500,
      quantity: 1,
      date: "2024-10-18",
      status: "shipped",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/OIP%20%285%29-IatAw7ed0W8O7i74qrPNyAJK4e4Lj9.webp",
    },
    {
      id: 3,
      productName: "Woven Basket",
      seller: "Meskerem Crafts",
      price: 350,
      quantity: 3,
      date: "2024-10-15",
      status: "pending",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download-u7hHi7fxRHmGK6Cwo7Vyaw3uQ9rXlP.webp",
    },
  ])

  const [savedProducts, setSavedProducts] = useState<SavedProduct[]>([
    {
      id: 1,
      name: "Embroidered Dress",
      price: 1200,
      seller: "Tigist Fashion",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/OIP-9rehHqLYmtzV8KQS3lq0brDWbGOshR.webp",
      rating: 4.8,
    },
    {
      id: 2,
      name: "Decorative Gourd",
      price: 280,
      seller: "Habesha Crafts",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/OIP%20%283%29-fdsF35hw4ea0WCbGRK5mnToREYRW1y.webp",
      rating: 4.5,
    },
  ])

  const [activeTab, setActiveTab] = useState<"orders" | "saved" | "history" | "messages">("orders")
  const { t } = useLanguage()
  const [ratingModal, setRatingModal] = useState<{ isOpen: boolean; orderId: number; productName: string }>({
    isOpen: false,
    orderId: 0,
    productName: ''
  })
  const { toast } = useToast()

  const handleRemoveSaved = (id: number) => {
    setSavedProducts(savedProducts.filter((p) => p.id !== id))
    toast({
      title: "Removed from saved",
      description: "Product has been removed from your saved items",
    })
  }

  const handleLeaveRating = (orderId: number, productName: string) => {
    setRatingModal({
      isOpen: true,
      orderId,
      productName
    })
  }

  const handleRatingSubmit = (rating: number, review: string) => {
    toast({
      title: "Rating submitted",
      description: `Thank you for rating this product ${rating} star${rating > 1 ? 's' : ''}!`,
    })
    setRatingModal({ isOpen: false, orderId: 0, productName: '' })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered":
        return "bg-green-100 text-green-800"
      case "shipped":
        return "bg-blue-100 text-blue-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <ProtectedRoute requiredRole="buyer">
      <main className="min-h-screen bg-background flex flex-col">
        <Header />
        <div className="flex-1 px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-foreground">My Account</h1>
            <p className="text-muted-foreground mt-2">Manage your orders and saved items</p>
          </div>

          {/* Tabs */}
          <div className="flex gap-4 mb-8 border-b border-border">
            <button
              onClick={() => setActiveTab("orders")}
              className={`px-4 py-3 font-medium border-b-2 transition ${
                activeTab === "orders"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <div className="flex items-center gap-2">
                <ShoppingBag size={20} />
                My Orders
              </div>
            </button>
            <button
              onClick={() => setActiveTab("saved")}
              className={`px-4 py-3 font-medium border-b-2 transition ${
                activeTab === "saved"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <div className="flex items-center gap-2">
                <Heart size={20} />
                Saved Products
              </div>
            </button>
            <button
              onClick={() => setActiveTab("history")}
              className={`px-4 py-3 font-medium border-b-2 transition ${
                activeTab === "history"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <div className="flex items-center gap-2">
                <Package size={20} />
                Purchase History
              </div>
            </button>
            <button
              onClick={() => setActiveTab("messages")}
              className={`px-4 py-3 font-medium border-b-2 transition ${
                activeTab === "messages"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <div className="flex items-center gap-2">
                <MessageSquare size={20} />
                Live Chat
              </div>
            </button>
          </div>

          {/* Orders Tab */}
          {activeTab === "orders" && (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="bg-muted rounded-2xl border border-border p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    <img
                      src={order.image || "/placeholder.svg"}
                      alt={order.productName}
                      className="w-24 h-24 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="text-lg font-bold text-foreground">{order.productName}</h3>
                          <p className="text-sm text-muted-foreground">Seller: {order.seller}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-4 mt-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Price</p>
                          <p className="font-semibold text-foreground">{order.price} ETB</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Quantity</p>
                          <p className="font-semibold text-foreground">{order.quantity}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Date</p>
                          <p className="font-semibold text-foreground">{order.date}</p>
                        </div>
                      </div>
                      <div className="flex gap-2 mt-4">
                        <Link href="/chat" className="text-primary hover:underline text-sm flex items-center gap-1">
                          <MessageSquare size={16} />
                          Contact Seller
                        </Link>
                        {order.status === "delivered" && (
                          <button
                            onClick={() => handleLeaveRating(order.id, order.productName)}
                            className="text-primary hover:underline text-sm flex items-center gap-1"
                          >
                            <Star size={16} />
                            Leave Rating
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Saved Products Tab */}
          {activeTab === "saved" && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedProducts.map((product) => (
                <div key={product.id} className="bg-muted rounded-2xl border border-border overflow-hidden">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-bold text-foreground mb-1">{product.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{product.seller}</p>
                    <div className="flex justify-between items-center mb-4">
                      <p className="text-lg font-bold text-primary">{product.price} ETB</p>
                      <Rating rating={product.rating} size="sm" showValue={true} />
                    </div>
                    <div className="flex gap-2">
                      <Button className="flex-1 bg-primary text-white">Add to Cart</Button>
                      <button
                        onClick={() => handleRemoveSaved(product.id)}
                        className="px-4 py-2 border border-border rounded-lg hover:bg-background transition"
                      >
                        <Heart size={18} className="fill-destructive text-destructive" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Purchase History Tab */}
          {activeTab === "history" && (
            <div className="bg-muted rounded-2xl border border-border overflow-hidden">
              <div className="p-6 border-b border-border">
                <h2 className="text-2xl font-bold text-foreground">Purchase History</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-background border-b border-border">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Product</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Seller</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Amount</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Date</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id} className="border-b border-border hover:bg-background transition">
                        <td className="px-6 py-4 text-foreground">{order.productName}</td>
                        <td className="px-6 py-4 text-foreground">{order.seller}</td>
                        <td className="px-6 py-4 font-semibold text-foreground">{order.price * order.quantity} ETB</td>
                        <td className="px-6 py-4 text-foreground">{order.date}</td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}
                          >
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Messages Tab */}
          {activeTab === "messages" && (
            <div className="bg-muted rounded-2xl border border-border p-6">
              <MessagingInterface />
            </div>
          )}
        </div>
      </div>
      <Footer />
      
      <RatingModal
        isOpen={ratingModal.isOpen}
        onClose={() => setRatingModal({ isOpen: false, orderId: 0, productName: '' })}
        onSubmit={handleRatingSubmit}
        productName={ratingModal.productName}
      />
    </main>
    </ProtectedRoute>
  )
}
