import { Check } from 'lucide-react'
import { Button } from "@/components/ui/button"
import Link from "next/link"

const plans = [
  {
    name: "Basic Home Clean",
    price: "$125",
    period: "starting at",
    description: "Perfect for regular maintenance of 2-3 room homes.",
    features: ["General Dusting", "Vacuuming & Mopping", "Bathroom Sanitization", "Kitchen Surface Clean", "Trash Removal"],
    highlight: false,
  },
  {
    name: "Full Deep Clean",
    price: "$200",
    period: "starting at",
    description: "A thorough top-to-bottom clean for the whole house.",
    features: ["Deep Dusting (Baseboards/Vents)", "Inside Windows", "Appliance Exteriors", "Cabinet Fronts", "Deep Scrub Bathrooms", "Linen Change"],
    highlight: true,
  },
  {
    name: "Commercial",
    price: "$35",
    period: "per hour",
    description: "Reliable cleaning for your business or office space.",
    features: ["Custom Schedule", "Office & Desk Cleaning", "Restroom Maintenance", "Breakroom Cleaning", "Floor Care"],
    highlight: false,
  },
]

export function Pricing() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-primary/5 -skew-y-3 transform origin-top-left scale-110 z-0"></div>
      
      <div className="container relative z-10 px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Transparent Pricing</h2>
          <p className="text-muted-foreground text-lg">
            Simple, competitive rates for Fort Walton Beach and surrounding areas.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`glass-card rounded-3xl p-8 flex flex-col relative ${
                plan.highlight ? "border-primary/50 ring-4 ring-primary/10 scale-105 z-10" : "border-white/50"
              }`}
            >
              {plan.highlight && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-primary">{plan.price}</span>
                  <span className="text-muted-foreground text-sm">{plan.period}</span>
                </div>
                <p className="text-muted-foreground mt-4 text-sm">{plan.description}</p>
              </div>

              <ul className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <div className="mt-1 bg-secondary/30 p-1 rounded-full">
                      <Check className="h-3 w-3 text-green-700" />
                    </div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button 
                className={`w-full rounded-xl py-6 ${
                  plan.highlight ? "bg-primary hover:bg-primary/90" : "bg-white hover:bg-gray-50 text-foreground border border-gray-200"
                }`}
                asChild
              >
                <Link href="#book">Book This Service</Link>
              </Button>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground bg-white/40 inline-block px-6 py-2 rounded-full backdrop-blur-sm border border-white/30">
            * Prices may vary based on square footage and specific requirements. Contact for a custom quote.
          </p>
        </div>
      </div>
    </section>
  )
}
