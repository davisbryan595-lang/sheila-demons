import { Button } from "@/components/ui/button"
import { ArrowRight, Star } from 'lucide-react'
import Link from "next/link"

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/sparkling-clean-bright-living-room-luxury-interior.jpg"
          alt="Sparkling clean home"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/40 via-white/20 to-transparent backdrop-blur-[2px]"></div>
      </div>

      <div className="container relative z-10 px-4 md:px-6">
        <div className="max-w-3xl">
          <div className="glass-panel p-8 md:p-12 rounded-3xl animate-in fade-in slide-in-from-bottom-10 duration-1000">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/30 border border-secondary/40 text-secondary-foreground text-sm font-semibold mb-6">
              <Star className="h-4 w-4 fill-current" />
              <span>Applied Cleaning Service Technician</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground mb-4">
              Professional Cleaning <br />
              <span className="text-primary">That Shines</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              Experience the difference of a detail-oriented, eco-friendly deep clean. 
              Serving Fort Walton Beach and surrounding areas with pride and precision.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="rounded-full text-lg h-12 px-8 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20" asChild>
                <Link href="#book">
                  Get a Quote <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full text-lg h-12 px-8 bg-white/50 border-white/60 hover:bg-white/80 backdrop-blur-sm" asChild>
                <Link href="#gallery">
                  See Results
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative Glass Blobs */}
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-primary/30 rounded-full mix-blend-overlay filter blur-xl animate-blob"></div>
      <div className="absolute top-1/3 right-1/4 w-24 h-24 bg-secondary/40 rounded-full mix-blend-overlay filter blur-xl animate-blob animation-delay-2000"></div>
    </section>
  )
}
