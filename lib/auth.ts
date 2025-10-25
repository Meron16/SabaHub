// Simple authentication utilities
// In a real app, you'd use proper authentication libraries like NextAuth.js

export interface User {
  id: string
  email: string
  name: string
  role: 'buyer' | 'seller'
  storeName?: string
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
}

// Mock authentication functions
export const mockLogin = (email: string, password: string, role: 'buyer' | 'seller'): User | null => {
  // In a real app, this would validate against a database
  if (email && password) {
    return {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name: email.split('@')[0],
      role,
      storeName: role === 'seller' ? `${email.split('@')[0]}'s Store` : undefined
    }
  }
  return null
}

export const mockLogout = (): void => {
  // In a real app, this would clear server-side sessions
  localStorage.removeItem('user')
}

export const getStoredUser = (): User | null => {
  if (typeof window === 'undefined') return null
  const stored = localStorage.getItem('user')
  return stored ? JSON.parse(stored) : null
}

export const storeUser = (user: User): void => {
  if (typeof window === 'undefined') return
  localStorage.setItem('user', JSON.stringify(user))
}

export const requireAuth = (requiredRole?: 'buyer' | 'seller'): User | null => {
  const user = getStoredUser()
  if (!user) return null
  if (requiredRole && user.role !== requiredRole) return null
  return user
}
