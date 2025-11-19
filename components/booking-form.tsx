"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { CalendarIcon, Send } from 'lucide-react'
import { useState } from "react"
import { cn } from "@/lib/utils"

export function BookingForm() {
  const [date, setDate] = useState<Date>()

  return (
    <section id="book" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/5 pointer-events-none"></div>
      
      <div className="container px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary">Ready for Spotless?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Book your cleaning service today. Fill out the form and we'll confirm your appointment shortly.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4 p-4 bg-white/40 backdrop-blur-sm rounded-2xl border border-white/50">
                <div className="h-12 w-12 rounded-full bg-secondary/20 flex items-center justify-center text-green-700">
                  <Send className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-bold">Direct Contact</p>
                  <p className="text-sm text-muted-foreground">Message on FB for quick quotes!</p>
                </div>
              </div>
              
              <div className="glass-panel p-6 rounded-2xl">
                <h3 className="font-bold mb-2">Service Areas</h3>
                <p className="text-sm text-muted-foreground">Proudly serving Fort Walton Beach, FL 32548 and surrounding communities.</p>
              </div>
            </div>
          </div>

          <div className="glass-card p-8 md:p-10 rounded-[2rem] shadow-2xl border-t border-white/80">
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium ml-1">First Name</label>
                  <Input placeholder="Jane" className="bg-white/50 border-white/40 focus:bg-white/80 rounded-xl h-12" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium ml-1">Last Name</label>
                  <Input placeholder="Doe" className="bg-white/50 border-white/40 focus:bg-white/80 rounded-xl h-12" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium ml-1">Email</label>
                <Input type="email" placeholder="jane@example.com" className="bg-white/50 border-white/40 focus:bg-white/80 rounded-xl h-12" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium ml-1">Service Type</label>
                <Select>
                  <SelectTrigger className="bg-white/50 border-white/40 focus:bg-white/80 rounded-xl h-12">
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="basic">Basic Home Clean</SelectItem>
                    <SelectItem value="deep">Full Deep Clean</SelectItem>
                    <SelectItem value="commercial">Commercial Service</SelectItem>
                    <SelectItem value="move">Move-In/Move-Out</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium ml-1">Preferred Date</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-full justify-start text-left font-normal bg-white/50 border-white/40 hover:bg-white/80 rounded-xl h-12",
                        !date && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {date ? format(date, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 bg-white/90 backdrop-blur-xl border-white/50" align="start">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium ml-1">Notes / Square Footage</label>
                <Textarea 
                  placeholder="Approx 2000 sq ft, 3 bed 2 bath. Please focus on the kitchen..." 
                  className="bg-white/50 border-white/40 focus:bg-white/80 rounded-xl min-h-[100px]" 
                />
              </div>

              <Button type="submit" className="w-full h-12 rounded-xl bg-secondary hover:bg-secondary/90 text-secondary-foreground font-bold text-lg shadow-lg hover:shadow-xl transition-all">
                Request Booking
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
