"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, MessageSquare, Store, ShoppingBag, LogOut, User } from "lucide-react"
import { useAuth } from "./auth-provider"
import { useLanguage } from "./language-provider"
import { CartNotification } from "./cart-notification"
import { LanguageSelector } from "./language-selector"
import { Button } from "./ui/button"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const { user, isAuthenticated, logout } = useAuth()
  const { t } = useLanguage()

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
            {t('nav.pricing')}
          </Link>
          <Link href="/examples" className="text-foreground hover:text-primary transition">
            {t('nav.examples')}
          </Link>
          <Link href="/features" className="text-foreground hover:text-primary transition">
            {t('nav.features')}
          </Link>
          {isAuthenticated && (
            <Link href="/chat" className="text-foreground hover:text-primary transition flex items-center gap-2">
              <MessageSquare size={18} />
              {t('nav.chat')}
            </Link>
          )}
          <Link
            href="/dashboard/seller"
            className="text-foreground hover:text-primary transition flex items-center gap-2"
          >
            <Store size={18} />
            {t('nav.sell')}
          </Link>
          <Link
            href="/dashboard/buyer"
            className="text-foreground hover:text-primary transition flex items-center gap-2"
          >
            <ShoppingBag size={18} />
            {t('nav.my_account')}
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <LanguageSelector />
          <Link href="/cart" className="text-foreground hover:text-primary transition">
            <CartNotification />
          </Link>
          {isAuthenticated ? (
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">Welcome, {user?.name}</span>
              <Link
                href={user?.role === 'seller' ? '/dashboard/seller' : '/dashboard/buyer'}
                className="text-foreground hover:text-primary transition flex items-center gap-2"
              >
                <User size={18} />
                {t('nav.dashboard')}
              </Link>
              <Button
                onClick={logout}
                variant="outline"
                size="sm"
                className="flex items-center gap-2"
              >
                <LogOut size={16} />
                {t('dashboard.logout')}
              </Button>
            </div>
          ) : (
            <>
              <Link href="/login" className="text-foreground hover:text-primary transition">
                {t('nav.login')}
              </Link>
              <Link href="/signup" className="bg-primary text-white px-6 py-2 rounded-full hover:bg-primary/90 transition">
                {t('nav.signup')}
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-background border-t border-border p-4 space-y-4">
          <div className="flex items-center gap-4 mb-4">
            <LanguageSelector />
            <Link href="/cart" className="text-foreground hover:text-primary transition">
              <CartNotification />
            </Link>
          </div>
          <Link href="/pricing" className="block text-foreground hover:text-primary">
            {t('nav.pricing')}
          </Link>
          <Link href="/examples" className="block text-foreground hover:text-primary">
            {t('nav.examples')}
          </Link>
          <Link href="/features" className="block text-foreground hover:text-primary">
            {t('nav.features')}
          </Link>
          {isAuthenticated && (
            <Link href="/chat" className="block text-foreground hover:text-primary flex items-center gap-2">
              <MessageSquare size={18} />
              {t('nav.chat')}
            </Link>
          )}
          <Link href="/dashboard/seller" className="block text-foreground hover:text-primary flex items-center gap-2">
            <Store size={18} />
            {t('nav.sell')}
          </Link>
          <Link href="/dashboard/buyer" className="block text-foreground hover:text-primary flex items-center gap-2">
            <ShoppingBag size={18} />
            {t('nav.my_account')}
          </Link>
          {isAuthenticated ? (
            <div className="space-y-4">
              <div className="text-sm text-muted-foreground">Welcome, {user?.name}</div>
              <Link
                href={user?.role === 'seller' ? '/dashboard/seller' : '/dashboard/buyer'}
                className="block text-foreground hover:text-primary flex items-center gap-2"
              >
                <User size={18} />
                {t('nav.dashboard')}
              </Link>
              <Button
                onClick={logout}
                variant="outline"
                size="sm"
                className="w-full flex items-center gap-2"
              >
                <LogOut size={16} />
                {t('dashboard.logout')}
              </Button>
            </div>
          ) : (
            <>
              <Link href="/login" className="block text-foreground hover:text-primary">
                {t('nav.login')}
              </Link>
              <Link href="/signup" className="block bg-primary text-white px-6 py-2 rounded-full text-center">
                {t('nav.signup')}
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  )
}
