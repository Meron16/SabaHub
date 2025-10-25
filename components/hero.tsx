import Link from "next/link"

export function Hero() {
  return (
    <section className="bg-background py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            CELEBRATE ETHIOPIAN ARTISTRY
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Discover authentic handmade crafts from Ethiopian artisans. Support local talent, own unique pieces. Start
            your collection today.
          </p>
          <Link
            href="/signup"
            className="inline-block bg-primary text-white px-8 py-3 rounded-full hover:bg-primary/90 transition font-semibold"
          >
            Start Shopping
          </Link>
        </div>
        <div className="bg-gradient-to-br from-accent to-secondary rounded-3xl p-8 h-96 flex items-center justify-center overflow-hidden">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download-u7hHi7fxRHmGK6Cwo7Vyaw3uQ9rXlP.webp"
            alt="Ethiopian woven baskets"
            className="w-full h-full object-cover rounded-2xl"
          />
        </div>
      </div>
    </section>
  )
}
