export function Features() {
  const features = [
    {
      number: 1,
      title: "Browse Authentic Crafts",
      description: "Explore pottery, jewelry, embroidery, baskets, and more from Ethiopian artisans.",
      icon: "🎨",
    },
    {
      number: 2,
      title: "Add to Cart",
      description: "Select your favorite handmade pieces and add them to your cart with ease.",
      icon: "🛒",
    },
    {
      number: 3,
      title: "Secure Checkout",
      description: "Pay safely with Ethiopian Birr using multiple payment methods.",
      icon: "💳",
    },
    {
      number: 4,
      title: "Support Artisans",
      description: "Your purchase directly supports Ethiopian craftspeople and their families.",
      icon: "❤️",
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-foreground mb-4">SHOP WITH PURPOSE</h2>
        <p className="text-center text-muted-foreground mb-16 text-lg">
          4 simple steps to own authentic Ethiopian crafts.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature) => (
            <div key={feature.number} className="bg-background rounded-2xl p-8 border border-border">
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-accent text-foreground rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
                  {feature.number}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </div>
              <div className="text-4xl">{feature.icon}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
