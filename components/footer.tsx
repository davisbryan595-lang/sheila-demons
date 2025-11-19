import { Facebook, Mail, MapPin, Phone } from 'lucide-react'
import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8 relative overflow-hidden">
      {/* Glass overlay for footer */}
      <div className="absolute inset-0 bg-white/5 backdrop-blur-[2px]"></div>
      
      <div className="container px-4 md:px-6 relative z-10">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold mb-4">Sheila Demons</h3>
            <p className="text-primary-foreground/80 mb-6">
              Applied Cleaning Service Technician. Professional, reliable, and detailed cleaning services for homes and businesses.
            </p>
            <div className="flex gap-4">
              <Link href="https://www.facebook.com/sheila.demons.2025" className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition-colors">
                <Mail className="h-5 w-5" />
              </Link>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="#home" className="text-primary-foreground/80 hover:text-white transition-colors">Home</Link></li>
              <li><Link href="#services" className="text-primary-foreground/80 hover:text-white transition-colors">Services</Link></li>
              <li><Link href="#gallery" className="text-primary-foreground/80 hover:text-white transition-colors">Gallery</Link></li>
              <li><Link href="#reviews" className="text-primary-foreground/80 hover:text-white transition-colors">Reviews</Link></li>
              <li><Link href="#book" className="text-primary-foreground/80 hover:text-white transition-colors">Book Now</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-4">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-0.5 opacity-80" />
                <span className="text-primary-foreground/80">Fort Walton Beach, FL 32548</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 opacity-80" />
                <span className="text-primary-foreground/80">(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 opacity-80" />
                <span className="text-primary-foreground/80">contact@sheilademons.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/20 pt-8 text-center text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Sheila Demons Cleaning Services. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
