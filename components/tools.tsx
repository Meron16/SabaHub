export function Tools() {
  const tools = [
    {
      title: "No hidden fees",
      description: "Straightforward pricing, no surprises",
      icon: "💰",
    },
    {
      title: "Real humans, not chatbots",
      description: "Help from real people, everytime",
      icon: "👥",
    },
    {
      title: "Easy-install apps",
      description: "More tools to extend & grow your store",
      icon: "🔌",
    },
    {
      title: "Design made easy",
      description: "Launch fast with 10+ free, SEO-optimized templates",
      icon: "🎨",
    },
    {
      title: "Sell your stuff anywhere",
      description: "Online or in person with the app",
      icon: "🛍️",
    },
    {
      title: "Accepts all payment types",
      description: "Cards, wallets, Venmo, PayPal & more",
      icon: "💳",
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-foreground mb-4">
          THE MUSCLE BEHIND YOUR HUSTLE
        </h2>
        <p className="text-center text-muted-foreground mb-16">
          All the tools you need to sell your stuff, grow your shop, and keep more of what you earn.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {tools.map((tool, index) => (
            <div key={index} className="bg-muted rounded-2xl p-8 border border-border text-center">
              <div className="text-5xl mb-4">{tool.icon}</div>
              <h3 className="text-xl font-bold text-foreground mb-2">{tool.title}</h3>
              <p className="text-muted-foreground">{tool.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
