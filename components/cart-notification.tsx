"use client"

import { ShoppingCart } from "lucide-react"
import { useCart } from "./cart-provider"
import { Badge } from "./ui/badge"

export function CartNotification() {
  const { getTotalItems } = useCart()
  const totalItems = getTotalItems()

  return (
    <div className="relative">
      <ShoppingCart className="w-6 h-6 text-foreground" />
      {totalItems > 0 && (
        <Badge 
          variant="destructive" 
          className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs"
        >
          {totalItems > 99 ? '99+' : totalItems}
        </Badge>
      )}
    </div>
  )
}
