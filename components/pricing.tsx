import Link from "next/link"

export function Pricing() {
  const plans = [
    {
      name: "Gold",
      price: "$0",
      period: "It's free",
      description: "The basics to sell online.",
      features: ["Up to 5 products", "Basic templates", "Email support"],
      cta: "Get started",
      highlighted: false,
    },
    {
      name: "Platinum",
      price: "$15",
      period: "/mo or save 20% annually",
      description: "For growing stores with more inventory and orders.",
      features: ["Up to 100 products", "Advanced templates", "Priority support", "Custom domain"],
      cta: "Get started",
      highlighted: true,
    },
    {
      name: "Diamond",
      price: "$30",
      period: "/mo or save 20% annually",
      description: "Top-tier support for stores at scale.",
      features: ["Unlimited products", "All templates", "24/7 support", "API access", "Advanced analytics"],
      cta: "Get started",
      highlighted: false,
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-foreground mb-4">Plans starting at $0</h2>
        <p className="text-center text-muted-foreground mb-16">
          <Link href="/pricing" className="text-primary hover:underline">
            Compare plans
          </Link>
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
    </section>
  )
}
