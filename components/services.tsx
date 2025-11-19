import { Sparkles, Home, Building2, Leaf } from 'lucide-react'
import { Button } from "@/components/ui/button"

const services = [
  {
    title: "Residential Deep Clean",
    description: "Comprehensive cleaning for your home including dusting, vacuuming, sanitizing kitchens and bathrooms, and more.",
    icon: Home,
    features: ["Dusting & Polishing", "Floor Care", "Kitchen & Bath Sanitization"],
  },
  {
    title: "Commercial Services",
    description: "Professional maintenance for offices, retail spaces, and move-out cleans. Keep your business looking its best.",
    icon: Building2,
    features: ["Office Maintenance", "Retail Spaces", "Move-In/Move-Out"],
  },
  {
    title: "Specialty Cleans",
    description: "Targeted cleaning services for specific needs including windows, carpets, and eco-friendly product options.",
    icon: Sparkles,
    features: ["Window Cleaning", "Carpet Refresh", "Eco-Friendly Products"],
  },
]

export function Services() {
  return (
    <section id="services" className="py-24 relative">
      <div className="container px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Cleaning Services</h2>
          <p className="text-muted-foreground text-lg">
            Tailored cleaning solutions designed to meet your specific needs with a touch of brilliance.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="glass-card rounded-3xl p-8 flex flex-col items-start relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/20 to-transparent rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
              
              <div className="bg-white/80 p-4 rounded-2xl shadow-sm mb-6 text-primary">
                <service.icon className="h-8 w-8" />
              </div>
              
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-muted-foreground mb-6 flex-grow">
                {service.description}
              </p>
              
              <ul className="space-y-2 mb-8 w-full">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-sm text-foreground/80">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>
              
              <Button variant="ghost" className="w-full border border-primary/20 hover:bg-primary hover:text-white transition-all rounded-xl group-hover:shadow-md">
                Learn More
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
