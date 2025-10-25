"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProtectedRoute } from "@/components/protected-route"
import { MessagingInterface } from "@/components/messaging-interface"
import { useLanguage } from "@/components/language-provider"

export default function ChatPage() {
  const { t } = useLanguage()

  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-background flex flex-col">
        <Header />
        <div className="flex-1 px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-foreground mb-2">{t('nav.chat')}</h1>
              <p className="text-muted-foreground">Real-time messaging between buyers and sellers</p>
            </div>
            <MessagingInterface />
          </div>
        </div>
        <Footer />
      </main>
    </ProtectedRoute>
  )
}