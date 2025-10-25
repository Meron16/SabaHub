"use client"

import { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './auth-provider'

interface Message {
  id: string
  senderId: string
  receiverId: string
  text: string
  timestamp: string
  isRead: boolean
  type: 'text' | 'product_link' | 'payment_proof'
  attachment?: string
  translatedText?: string
}

interface Conversation {
  id: string
  participants: {
    buyerId: string
    sellerId: string
    buyerName: string
    sellerName: string
    buyerAvatar?: string
    sellerAvatar?: string
  }
  lastMessage?: Message
  unreadCount: number
  messages: Message[]
}

interface MessagingContextType {
  conversations: Conversation[]
  activeConversation: Conversation | null
  setActiveConversation: (conversation: Conversation | null) => void
  sendMessage: (receiverId: string, text: string, type?: 'text' | 'product_link' | 'payment_proof', attachment?: string) => void
  markAsRead: (conversationId: string) => void
  getUnreadCount: () => number
  getConversationWithUser: (userId: string) => Conversation | null
}

const MessagingContext = createContext<MessagingContextType | undefined>(undefined)

export function MessagingProvider({ children }: { children: React.ReactNode }) {
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [activeConversation, setActiveConversation] = useState<Conversation | null>(null)
  const { user } = useAuth()

  // Mock data for demonstration
  useEffect(() => {
    if (user) {
      const mockConversations: Conversation[] = [
        {
          id: 'conv1',
          participants: {
            buyerId: user.id,
            sellerId: 'seller1',
            buyerName: user.name,
            sellerName: 'Abebe Pottery Shop',
            buyerAvatar: '/placeholder-user.jpg',
            sellerAvatar: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/OIP%20%284%29-9XrIh3HTwSiQie27dyudg8V5ahmGeK.webp'
          },
          unreadCount: 2,
          messages: [
            {
              id: 'msg1',
              senderId: 'seller1',
              receiverId: user.id,
              text: 'Hello! Thank you for your interest in our pottery. How can I help you?',
              timestamp: new Date(Date.now() - 3600000).toISOString(),
              isRead: true,
              type: 'text'
            },
            {
              id: 'msg2',
              senderId: user.id,
              receiverId: 'seller1',
              text: 'I\'m interested in the traditional clay pots. Do you have any in stock?',
              timestamp: new Date(Date.now() - 3000000).toISOString(),
              isRead: true,
              type: 'text'
            },
            {
              id: 'msg3',
              senderId: 'seller1',
              receiverId: user.id,
              text: 'Yes, we have several designs available. Would you like to see some photos?',
              timestamp: new Date(Date.now() - 1800000).toISOString(),
              isRead: false,
              type: 'text'
            },
            {
              id: 'msg4',
              senderId: 'seller1',
              receiverId: user.id,
              text: 'Here are some of our latest pieces',
              timestamp: new Date(Date.now() - 900000).toISOString(),
              isRead: false,
              type: 'product_link',
              attachment: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/OIP%20%284%29-9XrIh3HTwSiQie27dyudg8V5ahmGeK.webp'
            }
          ],
          lastMessage: {
            id: 'msg4',
            senderId: 'seller1',
            receiverId: user.id,
            text: 'Here are some of our latest pieces',
            timestamp: new Date(Date.now() - 900000).toISOString(),
            isRead: false,
            type: 'product_link',
            attachment: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/OIP%20%284%29-9XrIh3HTwSiQie27dyudg8V5ahmGeK.webp'
          }
        },
        {
          id: 'conv2',
          participants: {
            buyerId: user.id,
            sellerId: 'seller2',
            buyerName: user.name,
            sellerName: 'Almaz Jewelry',
            buyerAvatar: '/placeholder-user.jpg',
            sellerAvatar: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/OIP%20%285%29-IatAw7ed0W8O7i74qrPNyAJK4e4Lj9.webp'
          },
          unreadCount: 0,
          messages: [
            {
              id: 'msg5',
              senderId: user.id,
              receiverId: 'seller2',
              text: 'Do you have any gold rings available?',
              timestamp: new Date(Date.now() - 7200000).toISOString(),
              isRead: true,
              type: 'text'
            },
            {
              id: 'msg6',
              senderId: 'seller2',
              receiverId: user.id,
              text: 'Yes, we have several gold ring designs. What size are you looking for?',
              timestamp: new Date(Date.now() - 7000000).toISOString(),
              isRead: true,
              type: 'text'
            }
          ],
          lastMessage: {
            id: 'msg6',
            senderId: 'seller2',
            receiverId: user.id,
            text: 'Yes, we have several gold ring designs. What size are you looking for?',
            timestamp: new Date(Date.now() - 7000000).toISOString(),
            isRead: true,
            type: 'text'
          }
        }
      ]
      setConversations(mockConversations)
    }
  }, [user])

  const sendMessage = (receiverId: string, text: string, type: 'text' | 'product_link' | 'payment_proof' = 'text', attachment?: string) => {
    if (!user) return

    const newMessage: Message = {
      id: `msg_${Date.now()}`,
      senderId: user.id,
      receiverId,
      text,
      timestamp: new Date().toISOString(),
      isRead: false,
      type,
      attachment
    }

    setConversations(prev => 
      prev.map(conv => {
        const isParticipant = (conv.participants.buyerId === user.id && conv.participants.sellerId === receiverId) ||
                             (conv.participants.sellerId === user.id && conv.participants.buyerId === receiverId)
        
        if (isParticipant) {
          return {
            ...conv,
            messages: [...conv.messages, newMessage],
            lastMessage: newMessage,
            unreadCount: conv.participants.sellerId === user.id ? conv.unreadCount + 1 : conv.unreadCount
          }
        }
        return conv
      })
    )

    // Update active conversation if it matches
    if (activeConversation && 
        ((activeConversation.participants.buyerId === user.id && activeConversation.participants.sellerId === receiverId) ||
         (activeConversation.participants.sellerId === user.id && activeConversation.participants.buyerId === receiverId))) {
      setActiveConversation(prev => prev ? {
        ...prev,
        messages: [...prev.messages, newMessage],
        lastMessage: newMessage
      } : null)
    }
  }

  const markAsRead = (conversationId: string) => {
    setConversations(prev =>
      prev.map(conv =>
        conv.id === conversationId
          ? { ...conv, unreadCount: 0, messages: conv.messages.map(msg => ({ ...msg, isRead: true })) }
          : conv
      )
    )

    if (activeConversation?.id === conversationId) {
      setActiveConversation(prev => prev ? {
        ...prev,
        unreadCount: 0,
        messages: prev.messages.map(msg => ({ ...msg, isRead: true }))
      } : null)
    }
  }

  const getUnreadCount = () => {
    return conversations.reduce((total, conv) => total + conv.unreadCount, 0)
  }

  const getConversationWithUser = (userId: string) => {
    return conversations.find(conv => 
      conv.participants.buyerId === userId || conv.participants.sellerId === userId
    ) || null
  }

  return (
    <MessagingContext.Provider value={{
      conversations,
      activeConversation,
      setActiveConversation,
      sendMessage,
      markAsRead,
      getUnreadCount,
      getConversationWithUser
    }}>
      {children}
    </MessagingContext.Provider>
  )
}

export function useMessaging() {
  const context = useContext(MessagingContext)
  if (context === undefined) {
    throw new Error('useMessaging must be used within a MessagingProvider')
  }
  return context
}
