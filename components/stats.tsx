export function Stats() {
  const stats = [
    { number: "500+", label: "Artisans on platform" },
    { number: "10K+", label: "Handmade products" },
    { number: "50M+ ETB", label: "In artisan earnings" },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-foreground mb-16">
          SUPPORTING ETHIOPIAN ARTISANS
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-5xl font-bold text-primary mb-2">{stat.number}</p>
              <p className="text-xl text-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
