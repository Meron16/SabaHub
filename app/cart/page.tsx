"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProtectedRoute } from "@/components/protected-route"
import { useCart } from "@/components/cart-provider"
import { useLanguage } from "@/components/language-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ShoppingCart, Plus, Minus, Trash2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import Image from "next/image"

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, getTotalPrice, clearCart } = useCart()
  const { t } = useLanguage()
  const { toast } = useToast()

  const handleQuantityChange = (id: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(id)
      toast({
        title: t('common.remove'),
        description: "Item removed from cart",
      })
    } else {
      updateQuantity(id, newQuantity)
    }
  }

  const handleCheckout = () => {
    toast({
      title: "Checkout",
      description: "Redirecting to checkout...",
    })
  }

  const handleClearCart = () => {
    clearCart()
    toast({
      title: "Cart cleared",
      description: "All items removed from cart",
    })
  }

  if (items.length === 0) {
    return (
      <ProtectedRoute>
        <main className="min-h-screen bg-background flex flex-col">
          <Header />
          <div className="flex-1 px-4 sm:px-6 lg:px-8 py-20">
            <div className="max-w-4xl mx-auto">
              <div className="text-center py-16">
                <ShoppingCart className="w-24 h-24 text-muted-foreground mx-auto mb-6" />
                <h1 className="text-3xl font-bold text-foreground mb-4">Your cart is empty</h1>
                <p className="text-muted-foreground mb-8">Add some products to get started</p>
                <Button asChild className="bg-primary text-white">
                  <a href="/">Continue Shopping</a>
                </Button>
              </div>
            </div>
          </div>
          <Footer />
        </main>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-background flex flex-col">
        <Header />
        <div className="flex-1 px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-4xl font-bold text-foreground">{t('nav.cart')}</h1>
              <Button
                onClick={handleClearCart}
                variant="outline"
                className="text-destructive hover:text-destructive"
              >
                <Trash2 size={16} className="mr-2" />
                Clear Cart
              </Button>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="bg-muted rounded-2xl border border-border p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-200">
                        <Image
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          width={80}
                          height={80}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground mb-1">{item.name}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{item.seller}</p>
                        <p className="text-lg font-bold text-primary">{item.price} ETB</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                          >
                            <Minus size={16} />
                          </Button>
                          <Input
                            type="number"
                            value={item.quantity}
                            onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value) || 0)}
                            className="w-16 text-center"
                            min="1"
                          />
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                          >
                            <Plus size={16} />
                          </Button>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => removeFromCart(item.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-muted rounded-2xl border border-border p-6 sticky top-24">
                  <h2 className="text-xl font-bold text-foreground mb-6">Order Summary</h2>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{t('common.subtotal')}</span>
                      <span className="font-semibold">{getTotalPrice()} ETB</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Shipping</span>
                      <span className="font-semibold">Free</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Tax</span>
                      <span className="font-semibold">0 ETB</span>
                    </div>
                    <div className="border-t border-border pt-4">
                      <div className="flex justify-between text-lg font-bold">
                        <span>{t('common.total')}</span>
                        <span>{getTotalPrice()} ETB</span>
                      </div>
                    </div>
                  </div>

                  <Button
                    onClick={handleCheckout}
                    className="w-full bg-primary text-white mb-4"
                    size="lg"
                  >
                    {t('common.checkout')}
                  </Button>
                  
                  <Button
                    asChild
                    variant="outline"
                    className="w-full"
                  >
                    <a href="/">{t('common.continue_shopping')}</a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </main>
    </ProtectedRoute>
  )
}
