import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function PricingPage() {
  const plans = [
    {
      name: "Gold",
      price: "Free",
      period: "It's free",
      description: "Perfect for getting started with your craft shop.",
      features: ["Up to 5 products", "Basic templates", "Email support", "2.9% + 30 Birr transaction fees"],
      cta: "Get started",
      highlighted: false,
    },
    {
      name: "Platinum",
      price: "500 ETB",
      period: "/mo or save 20% annually",
      description: "For growing craft businesses with more inventory.",
      features: [
        "Up to 100 products",
        "Advanced templates",
        "Priority support",
        "Custom domain",
        "2.9% + 30 Birr transaction fees",
      ],
      cta: "Get started",
      highlighted: true,
    },
    {
      name: "Diamond",
      price: "1000 ETB",
      period: "/mo or save 20% annually",
      description: "Premium support for established artisan businesses.",
      features: [
        "Unlimited products",
        "All templates",
        "24/7 support",
        "API access",
        "Advanced analytics",
        "2.9% + 30 Birr transaction fees",
      ],
      cta: "Get started",
      highlighted: false,
    },
  ]

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />
      <div className="flex-1 px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold text-center text-foreground mb-4">
            Affordable Plans for Ethiopian Artisans
          </h1>
          <p className="text-center text-muted-foreground mb-16 text-lg">
            Choose the plan that's right for your craft business. All prices in Ethiopian Birr (ETB).
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-8 border-2 transition ${
                  plan.highlighted ? "border-primary bg-primary/5" : "border-border bg-background"
                }`}
              >
                <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  <p className="text-muted-foreground text-sm">{plan.period}</p>
                </div>
                <p className="text-muted-foreground mb-6">{plan.description}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-foreground">
                      <span className="text-primary">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/signup"
                  className={`block text-center py-3 rounded-full font-semibold transition ${
                    plan.highlighted
                      ? "bg-primary text-white hover:bg-primary/90"
                      : "bg-muted text-foreground hover:bg-muted/80"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
