"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useAuth } from "@/components/auth-provider"
import { mockLogin } from "@/lib/auth"
import { useToast } from "@/hooks/use-toast"

export default function SignUp() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    storeName: "",
    fullName: "",
    role: "buyer" as "buyer" | "seller",
  })
  
  const { login } = useAuth()
  const router = useRouter()
  const { toast } = useToast()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const user = mockLogin(formData.email, formData.password, formData.role)
    if (user) {
      // Update user with additional info
      const userWithDetails = {
        ...user,
        name: formData.fullName,
        storeName: formData.role === 'seller' ? formData.storeName : undefined
      }
      
      login(userWithDetails)
      toast({
        title: "Account created successfully",
        description: `Welcome, ${formData.fullName}!`,
      })
      
      // Redirect to appropriate dashboard
      const dashboardPath = formData.role === 'seller' ? '/dashboard/seller' : '/dashboard/buyer'
      router.push(dashboardPath)
    } else {
      toast({
        title: "Sign up failed",
        description: "Please try again.",
        variant: "destructive",
      })
    }
  }

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />
      <div className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="w-full max-w-md">
          <div className="bg-muted rounded-2xl p-8 border border-border">
            <h1 className="text-3xl font-bold text-foreground mb-2">Create your store</h1>
            <p className="text-muted-foreground mb-8">Join millions of sellers worldwide</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Account Type</label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                >
                  <option value="buyer">Buyer - Shop for products</option>
                  <option value="seller">Seller - Sell your products</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Your name"
                  required
                />
              </div>

              {formData.role === 'seller' && (
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Store Name</label>
                  <input
                    type="text"
                    name="storeName"
                    value={formData.storeName}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Your store name"
                    required
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="••••••••"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary/90 transition mt-6"
              >
                Create Store
              </button>
            </form>

            <p className="text-center text-muted-foreground mt-6">
              Already have an account?{" "}
              <Link href="/login" className="text-primary hover:underline font-semibold">
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
