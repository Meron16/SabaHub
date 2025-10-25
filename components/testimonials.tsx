export function Testimonials() {
  const testimonials = [
    {
      quote:
        "What I love about selling my jewelry through Big Cartel is how easy each step, from designing my store front to listing products and managing orders, has been and continues to be. It takes all the hassle out of it, so I can spend more time doing the thing I like the most - making jewelry.",
      author: "Anarres Metal",
      shop: "anarresmetal.bigcartel.com",
    },
    {
      quote:
        "The thing that I've always valued the most about the Big Cartel experience is the high quality customer service that they provide. I've been working with them for well over a decade, and everyone that I've ever dealt with has always been helpful, professional, and kind. And that means a lot.",
      author: "Hog Island Press",
      shop: "www.hogislandpress.com",
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-background rounded-2xl p-8 border border-border">
              <p className="text-foreground mb-6 italic">"{testimonial.quote}"</p>
              <p className="font-bold text-foreground mb-1">— {testimonial.author}</p>
              <p className="text-primary text-sm hover:underline cursor-pointer">Visit shop</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
