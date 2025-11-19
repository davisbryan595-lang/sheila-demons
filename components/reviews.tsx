import { Star, Quote } from 'lucide-react'

const reviews = [
  {
    name: "Sarah Jenkins",
    role: "Homeowner",
    content: "Sheila made my house sparkle – best cleaner ever! She paid attention to details I didn't even notice. Highly recommended!",
    rating: 5,
  },
  {
    name: "Mike Thompson",
    role: "Business Owner",
    content: "Reliable, thorough, and professional. Our office has never looked better. The glass surfaces are crystal clear.",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Move-out Clean",
    content: "Saved my security deposit! The deep clean was incredible, especially the kitchen appliances. Thank you Sheila!",
    rating: 5,
  },
]

export function Reviews() {
  return (
    <section id="reviews" className="py-24 relative">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Client Testimonials</h2>
          <div className="flex justify-center gap-1 mb-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="h-6 w-6 fill-secondary text-secondary" />
            ))}
          </div>
          <p className="text-muted-foreground">Rated 5 Stars by Fort Walton Beach Locals</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="glass-panel p-8 rounded-3xl relative">
              <Quote className="absolute top-6 right-6 h-10 w-10 text-primary/20" />
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                ))}
              </div>
              <p className="text-foreground/80 mb-6 italic leading-relaxed">"{review.content}"</p>
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold">
                  {review.name[0]}
                </div>
                <div>
                  <p className="font-bold text-sm">{review.name}</p>
                  <p className="text-xs text-muted-foreground">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
