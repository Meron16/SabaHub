export function Categories() {
  const categories = [
    "Pottery",
    "Jewelry",
    "Embroidery",
    "Baskets",
    "Textiles",
    "Candles",
    "Paintings",
    "Sculptures",
    "Accessories",
    "Home Decor",
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-foreground mb-4">ETHIOPIAN CRAFT CATEGORIES</h2>
        <p className="text-center text-muted-foreground mb-16">
          Explore the rich diversity of Ethiopian handmade crafts. From traditional pottery to contemporary jewelry:
        </p>

        <div className="grid md:grid-cols-5 gap-4">
          {categories.map((category, index) => (
            <div
              key={index}
              className="bg-background rounded-lg p-4 text-center border border-border hover:border-primary transition cursor-pointer"
            >
              <p className="text-foreground font-semibold">{category}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
