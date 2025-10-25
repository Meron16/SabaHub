"use client"

import { createContext, useContext, useState, useEffect } from 'react'

export type Language = 'en' | 'am' | 'om'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.products': 'Products',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.cart': 'Cart',
    'nav.login': 'Login',
    'nav.signup': 'Sign Up',
    'nav.dashboard': 'Dashboard',
    'nav.chat': 'Chat',
    'nav.sell': 'Sell',
    'nav.my_account': 'My Account',
    
    // Common
    'common.add_to_cart': 'Add to Cart',
    'common.price': 'Price',
    'common.quantity': 'Quantity',
    'common.total': 'Total',
    'common.subtotal': 'Subtotal',
    'common.checkout': 'Checkout',
    'common.continue_shopping': 'Continue Shopping',
    'common.remove': 'Remove',
    'common.edit': 'Edit',
    'common.delete': 'Delete',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.confirm': 'Confirm',
    'common.close': 'Close',
    'common.loading': 'Loading...',
    'common.error': 'Error',
    'common.success': 'Success',
    
    // Product
    'product.rating': 'Rating',
    'product.reviews': 'Reviews',
    'product.description': 'Description',
    'product.features': 'Features',
    'product.seller': 'Seller',
    'product.in_stock': 'In Stock',
    'product.out_of_stock': 'Out of Stock',
    'product.add_review': 'Add Review',
    'product.write_review': 'Write a Review',
    'product.review_placeholder': 'Share your thoughts about this product...',
    
    // Chat
    'chat.send_message': 'Send Message',
    'chat.type_message': 'Type a message...',
    'chat.online': 'Online',
    'chat.offline': 'Offline',
    'chat.unread_messages': 'Unread Messages',
    'chat.mark_as_read': 'Mark as Read',
    'chat.auto_translate': 'Auto Translate',
    'chat.send_product_link': 'Send Product Link',
    'chat.send_payment_proof': 'Send Payment Proof',
    
    // Dashboard
    'dashboard.overview': 'Overview',
    'dashboard.orders': 'Orders',
    'dashboard.products': 'Products',
    'dashboard.messages': 'Messages',
    'dashboard.settings': 'Settings',
    'dashboard.logout': 'Logout',
    
    // Language
    'language.english': 'English',
    'language.amharic': 'አማርኛ',
    'language.oromo': 'Afaan Oromo',
  },
  am: {
    // Navigation
    'nav.home': 'መነሻ',
    'nav.products': 'ምርቶች',
    'nav.about': 'ስለ',
    'nav.contact': 'አግኙን',
    'nav.cart': 'ጋሪ',
    'nav.login': 'ግባ',
    'nav.signup': 'ተመዝግብ',
    'nav.dashboard': 'ዳሽቦርድ',
    'nav.chat': 'ውይይት',
    'nav.sell': 'ሽጥ',
    'nav.my_account': 'የእኔ አካውንት',
    
    // Common
    'common.add_to_cart': 'ወደ ጋሪ ጨምር',
    'common.price': 'ዋጋ',
    'common.quantity': 'ብዛት',
    'common.total': 'ጠቅላላ',
    'common.subtotal': 'የጠቅላላ ክፍል',
    'common.checkout': 'ገዛ',
    'common.continue_shopping': 'መግዛት ቀጥል',
    'common.remove': 'አስወግድ',
    'common.edit': 'አርትዖ',
    'common.delete': 'ሰርዝ',
    'common.save': 'አስቀምጥ',
    'common.cancel': 'ሰርዝ',
    'common.confirm': 'አረጋግጥ',
    'common.close': 'ዝጋ',
    'common.loading': 'በመጫን ላይ...',
    'common.error': 'ስህተት',
    'common.success': 'ተሳክቷል',
    
    // Product
    'product.rating': 'ደረጃ',
    'product.reviews': 'ግምገማዎች',
    'product.description': 'መግለጫ',
    'product.features': 'ባህሪያት',
    'product.seller': 'ሻጭ',
    'product.in_stock': 'በመጋዘን ውስጥ',
    'product.out_of_stock': 'የተጠናቀቀ',
    'product.add_review': 'ግምገማ ጨምር',
    'product.write_review': 'ግምገማ ጻፍ',
    'product.review_placeholder': 'ስለዚህ ምርት አስተያየትዎን ያጋሩ...',
    
    // Chat
    'chat.send_message': 'መልዕክት ላክ',
    'chat.type_message': 'መልዕክት ይፃፉ...',
    'chat.online': 'በመስመር ላይ',
    'chat.offline': 'ከመስመር ውጭ',
    'chat.unread_messages': 'ያልተነበቡ መልዕክቶች',
    'chat.mark_as_read': 'እንደ ተነባ ምልክት አድርግ',
    'chat.auto_translate': 'ራስ-ሰር ትርጉም',
    'chat.send_product_link': 'የምርት አገናኝ ላክ',
    'chat.send_payment_proof': 'የክፍያ ማረጋገጫ ላክ',
    
    // Dashboard
    'dashboard.overview': 'አጠቃላይ እይታ',
    'dashboard.orders': 'ትዕዛዞች',
    'dashboard.products': 'ምርቶች',
    'dashboard.messages': 'መልዕክቶች',
    'dashboard.settings': 'ቅንብሮች',
    'dashboard.logout': 'ውጣ',
    
    // Language
    'language.english': 'English',
    'language.amharic': 'አማርኛ',
    'language.oromo': 'Afaan Oromo',
  },
  om: {
    // Navigation
    'nav.home': 'Mana',
    'nav.products': 'Fooyya\'ii',
    'nav.about': 'Waa\'ee',
    'nav.contact': 'Nu qunnamaa',
    'nav.cart': 'Gaarii',
    'nav.login': 'Seenuu',
    'nav.signup': 'Galmaa\'uu',
    'nav.dashboard': 'Daashboordii',
    'nav.chat': 'Hojii walii',
    'nav.sell': 'Gurguruu',
    'nav.my_account': 'Akkaawuntii Koo',
    
    // Common
    'common.add_to_cart': 'Gaarii Keessatti Dabalchi',
    'common.price': 'Gatii',
    'common.quantity': 'Baay\'ina',
    'common.total': 'Waliigalaa',
    'common.subtotal': 'Gidduu Waliigalaa',
    'common.checkout': 'Bitachuu',
    'common.continue_shopping': 'Bitachuu Itti Fufuu',
    'common.remove': 'Haqiisuu',
    'common.edit': 'Fooyya\'ii',
    'common.delete': 'Haqiisuu',
    'common.save': 'Qabachuu',
    'common.cancel': 'Dhiisuu',
    'common.confirm': 'Mirkaneessuu',
    'common.close': 'Cufuu',
    'common.loading': 'Fe\'uudha...',
    'common.error': 'Dogoggora',
    'common.success': 'Milkaa\'e',
    
    // Product
    'product.rating': 'Madaalli',
    'product.reviews': 'Yaada',
    'product.description': 'Ibsa',
    'product.features': 'Amala',
    'product.seller': 'Gurguraa',
    'product.in_stock': 'Qabamaa Jira',
    'product.out_of_stock': 'Qabamee Hin Jiru',
    'product.add_review': 'Yaada Dabalchi',
    'product.write_review': 'Yaada Barreessi',
    'product.review_placeholder': 'Waa\'ee fooyya\'ii kana yaada kee qoodi...',
    
    // Chat
    'chat.send_message': 'Ergaa Dhiyeessuu',
    'chat.type_message': 'Ergaa barreessaa...',
    'chat.online': 'Lakkoofsaa Jira',
    'chat.offline': 'Lakkoofsaa Hin Jiru',
    'chat.unread_messages': 'Ergaa Hin Dubbifne',
    'chat.mark_as_read': 'Akka Dubbifne Meeqaa',
    'chat.auto_translate': 'Ofii Hiika',
    'chat.send_product_link': 'Fooyya\'ii Liiŋkii Dhiyeessuu',
    'chat.send_payment_proof': 'Kaffaltii Mirkaneessuu Dhiyeessuu',
    
    // Dashboard
    'dashboard.overview': 'Hammaa',
    'dashboard.orders': 'Ajaja',
    'dashboard.products': 'Fooyya\'ii',
    'dashboard.messages': 'Ergaa',
    'dashboard.settings': 'Qindaa\'ina',
    'dashboard.logout': 'Ba\'uu',
    
    // Language
    'language.english': 'English',
    'language.amharic': 'አማርኛ',
    'language.oromo': 'Afaan Oromo',
  }
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en')

  useEffect(() => {
    const savedLanguage = localStorage.getItem('sabahub-language') as Language
    if (savedLanguage && ['en', 'am', 'om'].includes(savedLanguage)) {
      setLanguage(savedLanguage)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('sabahub-language', language)
  }, [language])

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
