import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function FeaturesPage() {
  const features = [
    {
      title: "No hidden fees",
      description: "Straightforward pricing with no surprises. You only pay transaction fees on what you sell.",
      icon: "💰",
    },
    {
      title: "Real humans, not chatbots",
      description: "Get help from real people who care about your success. Our support team is here for you.",
      icon: "👥",
    },
    {
      title: "Easy-install apps",
      description: "Extend your store with powerful apps. Add new features in just a few clicks.",
      icon: "🔌",
    },
    {
      title: "Design made easy",
      description: "Launch fast with 10+ free, SEO-optimized templates. No coding required.",
      icon: "🎨",
    },
    {
      title: "Sell your stuff anywhere",
      description: "Sell online or in person with our mobile app. Manage everything from one place.",
      icon: "🛍️",
    },
    {
      title: "Accepts all payment types",
      description: "Accept credit cards, digital wallets, Venmo, PayPal, and more.",
      icon: "💳",
    },
    {
      title: "Import from other platforms",
      description: "Easily import your products from Shopify, Etsy, or Squarespace.",
      icon: "📦",
    },
    {
      title: "Advanced analytics",
      description: "Track your sales, customers, and inventory with detailed analytics.",
      icon: "📊",
    },
  ]

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />
      <div className="flex-1 px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold text-center text-foreground mb-4">Powerful Features</h1>
          <p className="text-center text-muted-foreground mb-16 text-lg">
            Everything you need to run a successful online store
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-muted rounded-2xl p-8 border border-border">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
