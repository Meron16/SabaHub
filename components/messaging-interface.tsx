"use client"

import { useState, useRef, useEffect } from 'react'
import { Send, Paperclip, LinkIcon, Search, MessageSquare, User, Bot } from 'lucide-react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { useMessaging } from './messaging-provider'
import { useAuth } from './auth-provider'
import { useLanguage } from './language-provider'
import { useToast } from '@/hooks/use-toast'
import { Rating } from './rating'

export function MessagingInterface() {
  const [messageText, setMessageText] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [autoTranslate, setAutoTranslate] = useState(false)
  const [targetLanguage, setTargetLanguage] = useState('en')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  
  const { 
    conversations, 
    activeConversation, 
    setActiveConversation, 
    sendMessage, 
    markAsRead,
    getUnreadCount 
  } = useMessaging()
  
  const { user } = useAuth()
  const { t } = useLanguage()
  const { toast } = useToast()

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [activeConversation?.messages])

  useEffect(() => {
    if (activeConversation) {
      markAsRead(activeConversation.id)
    }
  }, [activeConversation, markAsRead])

  const handleSendMessage = () => {
    if (!messageText.trim() || !activeConversation || !user) return

    const receiverId = activeConversation.participants.buyerId === user.id 
      ? activeConversation.participants.sellerId 
      : activeConversation.participants.buyerId

    sendMessage(receiverId, messageText)
    setMessageText('')
    
    toast({
      title: t('chat.send_message'),
      description: 'Message sent successfully',
    })
  }

  const handleSendProductLink = () => {
    if (!activeConversation || !user) return

    const receiverId = activeConversation.participants.buyerId === user.id 
      ? activeConversation.participants.sellerId 
      : activeConversation.participants.buyerId

    sendMessage(receiverId, 'Check out this product', 'product_link', 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/OIP%20%284%29-9XrIh3HTwSiQie27dyudg8V5ahmGeK.webp')
    
    toast({
      title: 'Product link sent',
      description: 'Product link has been shared',
    })
  }

  const handleSendPaymentProof = () => {
    if (!activeConversation || !user) return

    const receiverId = activeConversation.participants.buyerId === user.id 
      ? activeConversation.participants.sellerId 
      : activeConversation.participants.buyerId

    sendMessage(receiverId, 'Payment proof attached', 'payment_proof', 'Payment_Proof_12345.pdf')
    
    toast({
      title: 'Payment proof sent',
      description: 'Payment proof has been shared',
    })
  }

  const filteredConversations = conversations.filter(conv =>
    conv.participants.buyerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.participants.sellerName.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const getOtherParticipant = (conversation: typeof activeConversation) => {
    if (!conversation || !user) return null
    
    return user.id === conversation.participants.buyerId 
      ? { 
          id: conversation.participants.sellerId, 
          name: conversation.participants.sellerName,
          avatar: conversation.participants.sellerAvatar 
        }
      : { 
          id: conversation.participants.buyerId, 
          name: conversation.participants.buyerName,
          avatar: conversation.participants.buyerAvatar 
        }
  }

  return (
    <div className="flex h-[600px] border border-border rounded-2xl overflow-hidden">
      {/* Conversations List */}
      <div className="w-full md:w-80 bg-muted border-r border-border flex flex-col">
        <div className="p-4 border-b border-border">
          <div className="flex items-center gap-2 mb-4">
            <MessageSquare className="text-primary" size={20} />
            <h2 className="text-xl font-bold text-foreground">{t('dashboard.messages')}</h2>
            {getUnreadCount() > 0 && (
              <span className="bg-primary text-white text-xs rounded-full px-2 py-1">
                {getUnreadCount()}
              </span>
            )}
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-3 text-muted-foreground" size={18} />
            <Input
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredConversations.map((conv) => {
            const otherParticipant = getOtherParticipant(conv)
            return (
              <button
                key={conv.id}
                onClick={() => setActiveConversation(conv)}
                className={`w-full p-4 border-b border-border text-left hover:bg-background transition ${
                  activeConversation?.id === conv.id ? "bg-background" : ""
                }`}
              >
                <div className="flex items-start gap-3">
                  <img
                    src={otherParticipant?.avatar || "/placeholder.svg"}
                    alt={otherParticipant?.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h3 className="font-semibold text-foreground truncate">
                        {otherParticipant?.name}
                      </h3>
                      {conv.unreadCount > 0 && (
                        <span className="bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                          {conv.unreadCount}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground truncate">
                      {conv.lastMessage?.text}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {conv.lastMessage?.timestamp && new Date(conv.lastMessage.timestamp).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Chat Area */}
      {activeConversation ? (
        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          <div className="p-4 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-3">
              {(() => {
                const otherParticipant = getOtherParticipant(activeConversation)
                return (
                  <>
                    <img
                      src={otherParticipant?.avatar || "/placeholder.svg"}
                      alt={otherParticipant?.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="font-semibold text-foreground">{otherParticipant?.name}</h3>
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        {t('chat.online')}
                      </p>
                    </div>
                  </>
                )
              })()}
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <select
                  value={targetLanguage}
                  onChange={(e) => setTargetLanguage(e.target.value)}
                  disabled={!autoTranslate}
                  className="text-sm px-2 py-1 rounded border border-border bg-background text-foreground disabled:opacity-50"
                >
                  <option value="en">English</option>
                  <option value="am">አማርኛ</option>
                  <option value="om">Afaan Oromo</option>
                </select>
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoTranslate}
                  onChange={(e) => setAutoTranslate(e.target.checked)}
                  className="w-4 h-4"
                />
                <span className="text-sm text-muted-foreground">{t('chat.auto_translate')}</span>
              </label>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {activeConversation.messages.map((msg) => {
              const isOwnMessage = msg.senderId === user?.id
              return (
                <div key={msg.id} className={`flex ${isOwnMessage ? "justify-end" : "justify-start"}`}>
                  <div className={`flex items-start gap-3 max-w-2xl ${isOwnMessage ? "flex-row-reverse" : ""}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      isOwnMessage 
                        ? "bg-primary text-white" 
                        : "bg-muted text-foreground"
                    }`}>
                      {isOwnMessage ? <User size={16} /> : <Bot size={16} />}
                    </div>
                    <div className={`px-4 py-3 rounded-2xl ${
                      isOwnMessage
                        ? "bg-primary text-white rounded-br-md"
                        : "bg-muted text-foreground rounded-bl-md"
                    }`}>
                      {msg.type === 'text' && (
                        <div>
                          <p className="text-sm leading-relaxed">{msg.text}</p>
                          {autoTranslate && msg.translatedText && targetLanguage !== 'en' && (
                            <p className="text-xs mt-2 opacity-75 italic border-t border-current pt-1">
                              {msg.translatedText}
                            </p>
                          )}
                        </div>
                      )}
                      {msg.type === 'product_link' && (
                        <div className="space-y-2">
                          <p className="text-sm">{msg.text}</p>
                          <img
                            src={msg.attachment || "/placeholder.svg"}
                            alt="Product"
                            className="w-32 h-32 rounded object-cover"
                          />
                        </div>
                      )}
                      {msg.type === 'payment_proof' && (
                        <div className="space-y-2">
                          <p className="text-sm">{msg.text}</p>
                          <div className="bg-white/20 px-3 py-2 rounded text-sm flex items-center gap-2">
                            <Paperclip size={16} />
                            {msg.attachment}
                          </div>
                        </div>
                      )}
                      <p className={`text-xs mt-2 ${
                        isOwnMessage ? "text-white/70" : "text-muted-foreground"
                      }`}>
                        {new Date(msg.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Message Input */}
          <div className="p-4 border-t border-border space-y-3">
            <div className="flex gap-2">
              <Button
                onClick={handleSendProductLink}
                variant="outline"
                size="sm"
                className="flex items-center gap-2 bg-transparent"
              >
                <LinkIcon size={16} />
                {t('chat.send_product_link')}
              </Button>
              <Button
                onClick={handleSendPaymentProof}
                variant="outline"
                size="sm"
                className="flex items-center gap-2 bg-transparent"
              >
                <Paperclip size={16} />
                {t('chat.send_payment_proof')}
              </Button>
            </div>
            <div className="flex gap-2">
              <Input
                placeholder={t('chat.type_message')}
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                className="flex-1"
              />
              <Button onClick={handleSendMessage} className="bg-primary text-white">
                <Send size={18} />
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center text-muted-foreground">
          <div className="text-center">
            <MessageSquare size={48} className="mx-auto mb-4 opacity-50" />
            <p>Select a conversation to start messaging</p>
          </div>
        </div>
      )}
    </div>
  )
}
