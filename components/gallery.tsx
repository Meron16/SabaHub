export function Gallery() {
  const shops = [
    {
      name: "Abebe Pottery Studio",
      category: "Pottery",
      badge: "Featured Artisan",
      url: "#",
    },
    {
      name: "Addis Jewelry Collective",
      category: "Jewelry",
      badge: "Award Winner",
      url: "#",
    },
    {
      name: "Habesha Weavers",
      category: "Baskets & Textiles",
      badge: "Featured Artisan",
      url: "#",
    },
    {
      name: "Addis Embroidery House",
      category: "Traditional Embroidery",
      badge: "Featured Artisan",
      url: "#",
    },
    {
      name: "Ethiopian Folk Art Studio",
      category: "Home Decor & Art",
      badge: "Award Winner",
      url: "#",
    },
    {
      name: "Addis Candle Works",
      category: "Handmade Candles",
      badge: "Featured Artisan",
      url: "#",
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-foreground mb-4">MEET OUR ARTISANS</h2>
        <p className="text-center text-muted-foreground mb-16">
          Explore authentic Ethiopian craft studios and support talented artisans directly.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {shops.map((shop, index) => (
            <div
              key={index}
              className="bg-muted rounded-2xl p-8 border border-border hover:shadow-lg transition cursor-pointer"
            >
              <div className="mb-4">
                <span className="inline-block bg-primary text-white text-xs px-3 py-1 rounded-full mb-2">
                  {shop.badge}
                </span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">{shop.name}</h3>
              <p className="text-muted-foreground">{shop.category}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
