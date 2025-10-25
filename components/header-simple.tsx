"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, MessageSquare, Store, ShoppingBag } from "lucide-react"

export function HeaderSimple() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-foreground flex items-center gap-2">
          <span className="text-primary">Sabahub</span>
          <span className="text-muted-foreground text-sm hidden sm:inline">Ethiopian Crafts</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/pricing" className="text-foreground hover:text-primary transition">
            Pricing
          </Link>
          <Link href="/examples" className="text-foreground hover:text-primary transition">
            Examples
          </Link>
          <Link href="/features" className="text-foreground hover:text-primary transition">
            Features
          </Link>
          <Link href="/chat" className="text-foreground hover:text-primary transition flex items-center gap-2">
            <MessageSquare size={18} />
            Chat
          </Link>
          <Link
            href="/dashboard/seller"
            className="text-foreground hover:text-primary transition flex items-center gap-2"
          >
            <Store size={18} />
            Sell
          </Link>
          <Link
            href="/dashboard/buyer"
            className="text-foreground hover:text-primary transition flex items-center gap-2"
          >
            <ShoppingBag size={18} />
            My Account
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Link href="/login" className="text-foreground hover:text-primary transition">
            Log in
          </Link>
          <Link href="/signup" className="bg-primary text-white px-6 py-2 rounded-full hover:bg-primary/90 transition">
            Sign up
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-background border-t border-border p-4 space-y-4">
          <Link href="/pricing" className="block text-foreground hover:text-primary">
            Pricing
          </Link>
          <Link href="/examples" className="block text-foreground hover:text-primary">
            Examples
          </Link>
          <Link href="/features" className="block text-foreground hover:text-primary">
            Features
          </Link>
          <Link href="/chat" className="block text-foreground hover:text-primary flex items-center gap-2">
            <MessageSquare size={18} />
            Chat
          </Link>
          <Link href="/dashboard/seller" className="block text-foreground hover:text-primary flex items-center gap-2">
            <Store size={18} />
            Sell
          </Link>
          <Link href="/dashboard/buyer" className="block text-foreground hover:text-primary flex items-center gap-2">
            <ShoppingBag size={18} />
            My Account
          </Link>
          <Link href="/login" className="block text-foreground hover:text-primary">
            Log in
          </Link>
          <Link href="/signup" className="block bg-primary text-white px-6 py-2 rounded-full text-center">
            Sign up
          </Link>
        </div>
      )}
    </header>
  )
}
