// Simple translation utility using a mock translation service
// In production, you would use Google Translate API, Microsoft Translator, or similar

const translations: Record<string, Record<string, string>> = {
  am: {
    "Hello! How can I help you?": "ሰላም! እንዴት ሊረዳዎ ይችላለሁ?",
    "I'm interested in the clay pots": "በሸክላ ሸንጣዎች ፍላጎት አለብኝ",
    "Great! We have many designs available": "ታላቅ! ብዙ ዲዛይኖች አሉን",
    "Your order is ready for pickup": "ትዕዛዝዎ ለመቀበል ዝግጁ ነው",
    "Do you have gold rings in stock?": "ወርቅ ቀለበቶች በክምችት ውስጥ አሉ?",
    "Yes, we have several designs": "አዎ፣ ብዙ ዲዛይኖች አሉን",
    "Thank you for your purchase!": "ለገዢዎ ምስጋና!",
    "Check out this product": "ይህን ምርት ይመልከቱ",
    "Payment proof attached": "ክፍያ ማስረጃ ተያይዟል",
  },
  or: {
    "Hello! How can I help you?": "Salaam! Akkamitti si gargaaruu danda'a?",
    "I'm interested in the clay pots": "Qamee dirtii keessatti fedhii qaba",
    "Great! We have many designs available": "Gaarii! Dizaayinni hedduun jira",
    "Your order is ready for pickup": "Gadataan kee fudhachuuf qophaa'a",
    "Do you have gold rings in stock?": "Muggaa warqee kuusaa keessatti jira?",
    "Yes, we have several designs": "Eeyyee, dizaayinni hedduun jira",
    "Thank you for your purchase!": "Bitaa keetiif galatoomaa!",
    "Check out this product": "Oomisha kana ilaalaa",
    "Payment proof attached": "Ragaa kaffaltii walitti qabame",
  },
}

export async function translateText(text: string, targetLanguage: string): Promise<string> {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 300))

  if (targetLanguage === "en") {
    return text
  }

  if (translations[targetLanguage] && translations[targetLanguage][text]) {
    return translations[targetLanguage][text]
  }

  // If translation not found, return original text
  return text
}

export const supportedLanguages = [
  { code: "en", name: "English" },
  { code: "am", name: "Amharic" },
  { code: "or", name: "Oromo" },
]
