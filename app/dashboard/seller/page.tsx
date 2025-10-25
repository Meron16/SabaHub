"use client"

import { useState } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProtectedRoute } from "@/components/protected-route"
import { Plus, BarChart3, Package, MessageSquare, Wallet, Edit2, Trash2, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { Rating } from "@/components/rating"
import { MessagingInterface } from "@/components/messaging-interface"
import { useLanguage } from "@/components/language-provider"

interface Product {
  id: number
  name: string
  price: number
  quantity: number
  image: string
  views: number
  orders: number
  rating: number
  totalRatings: number
}

export default function SellerDashboard() {
  const [activeTab, setActiveTab] = useState<"products" | "messages">("products")
  const { t } = useLanguage()
  const [products, setProducts] = useState<Product[]>([
    {
      id: 1,
      name: "Traditional Clay Pot",
      price: 450,
      quantity: 15,
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/OIP%20%284%29-9XrIh3HTwSiQie27dyudg8V5ahmGeK.webp",
      views: 234,
      orders: 12,
      rating: 4.5,
      totalRatings: 8,
    },
    {
      id: 2,
      name: "Gold Jewelry Set",
      price: 2500,
      quantity: 8,
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/OIP%20%285%29-IatAw7ed0W8O7i74qrPNyAJK4e4Lj9.webp",
      views: 456,
      orders: 8,
      rating: 4.8,
      totalRatings: 12,
    },
    {
      id: 3,
      name: "Woven Basket",
      price: 350,
      quantity: 20,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download-u7hHi7fxRHmGK6Cwo7Vyaw3uQ9rXlP.webp",
      views: 189,
      orders: 5,
      rating: 4.2,
      totalRatings: 6,
    },
  ])

  const [withdrawalMethod, setWithdrawalMethod] = useState("telebirr")
  const [withdrawalAmount, setWithdrawalAmount] = useState("")
  const { toast } = useToast()

  const totalRevenue = products.reduce((sum, p) => sum + p.price * p.orders, 0)
  const totalViews = products.reduce((sum, p) => sum + p.views, 0)
  const totalOrders = products.reduce((sum, p) => sum + p.orders, 0)

  const handleDeleteProduct = (id: number) => {
    setProducts(products.filter((p) => p.id !== id))
    toast({
      title: "Product deleted",
      description: "Product has been removed from your store",
    })
  }

  const handleWithdraw = () => {
    if (!withdrawalAmount || Number.parseFloat(withdrawalAmount) <= 0) {
      toast({
        title: "Invalid amount",
        description: "Please enter a valid withdrawal amount",
        variant: "destructive",
      })
      return
    }

    toast({
      title: "Withdrawal initiated",
      description: `${withdrawalAmount} ETB will be transferred to your ${withdrawalMethod}`,
    })
    setWithdrawalAmount("")
  }

  return (
    <ProtectedRoute requiredRole="seller">
      <main className="min-h-screen bg-background flex flex-col">
        <Header />
        <div className="flex-1 px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-12">
            <div>
              <h1 className="text-4xl font-bold text-foreground">Seller Dashboard</h1>
              <p className="text-muted-foreground mt-2">Manage your products and orders</p>
            </div>
            <Link
              href="/dashboard/products/new"
              className="bg-primary text-white px-6 py-3 rounded-full hover:bg-primary/90 transition flex items-center gap-2"
            >
              <Plus size={20} />
              Add Product
            </Link>
          </div>

          {/* Tabs */}
          <div className="flex gap-4 mb-8 border-b border-border">
            <button
              onClick={() => setActiveTab("products")}
              className={`px-4 py-3 font-medium border-b-2 transition ${
                activeTab === "products"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <div className="flex items-center gap-2">
                <Package size={20} />
                Products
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

          {/* Products Tab */}
          {activeTab === "products" && (
            <>
              {/* Stats */}
              <div className="grid md:grid-cols-4 gap-6 mb-12">
            <div className="bg-muted rounded-2xl p-6 border border-border">
              <div className="flex items-center gap-3 mb-2">
                <BarChart3 className="text-primary" size={24} />
                <p className="text-muted-foreground">Total Revenue</p>
              </div>
              <p className="text-3xl font-bold text-foreground">{totalRevenue.toLocaleString()} ETB</p>
            </div>
            <div className="bg-muted rounded-2xl p-6 border border-border">
              <div className="flex items-center gap-3 mb-2">
                <Package className="text-primary" size={24} />
                <p className="text-muted-foreground">Products</p>
              </div>
              <p className="text-3xl font-bold text-foreground">{products.length}</p>
            </div>
            <div className="bg-muted rounded-2xl p-6 border border-border">
              <div className="flex items-center gap-3 mb-2">
                <MessageSquare className="text-primary" size={24} />
                <p className="text-muted-foreground">Total Orders</p>
              </div>
              <p className="text-3xl font-bold text-foreground">{totalOrders}</p>
            </div>
            <div className="bg-muted rounded-2xl p-6 border border-border">
              <div className="flex items-center gap-3 mb-2">
                <BarChart3 className="text-primary" size={24} />
                <p className="text-muted-foreground">Total Views</p>
              </div>
              <p className="text-3xl font-bold text-foreground">{totalViews.toLocaleString()}</p>
            </div>
          </div>

          {/* Products Section */}
          <div className="bg-muted rounded-2xl border border-border overflow-hidden mb-12">
            <div className="p-6 border-b border-border">
              <h2 className="text-2xl font-bold text-foreground">Your Products</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-background border-b border-border">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Product</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Price</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Rating</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Quantity</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Views</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Orders</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id} className="border-b border-border hover:bg-background transition">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={product.image || "/placeholder.svg"}
                            alt={product.name}
                            className="w-10 h-10 rounded object-cover"
                          />
                          <span className="text-foreground font-medium">{product.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-foreground font-semibold">{product.price} ETB</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Rating rating={product.rating} size="sm" showValue={true} />
                          <span className="text-xs text-muted-foreground">({product.totalRatings})</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-foreground">{product.quantity}</td>
                      <td className="px-6 py-4 text-foreground">{product.views}</td>
                      <td className="px-6 py-4 text-foreground">{product.orders}</td>
                      <td className="px-6 py-4 flex gap-2">
                        <button className="text-primary hover:text-primary/80 transition">
                          <Edit2 size={18} />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(product.id)}
                          className="text-destructive hover:text-destructive/80 transition"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Withdrawal Section */}
          <div className="bg-muted rounded-2xl border border-border p-6">
            <div className="flex items-center gap-3 mb-6">
              <Wallet className="text-primary" size={28} />
              <h2 className="text-2xl font-bold text-foreground">Withdraw Balance</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Withdrawal Method</label>
                <select
                  value={withdrawalMethod}
                  onChange={(e) => setWithdrawalMethod(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground"
                >
                  <option value="telebirr">Telebirr</option>
                  <option value="cbe">CBE Birr</option>
                  <option value="hellocash">HelloCash</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Amount (ETB)</label>
                <input
                  type="number"
                  value={withdrawalAmount}
                  onChange={(e) => setWithdrawalAmount(e.target.value)}
                  placeholder="Enter amount"
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground"
                />
              </div>
            </div>
            <Button onClick={handleWithdraw} className="mt-6 bg-primary text-white w-full md:w-auto">
              Withdraw Now
            </Button>
          </div>
            </>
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
    </main>
    </ProtectedRoute>
  )
}
