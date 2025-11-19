"use client"

import { useState, useEffect } from "react"
import { Menu, X, Sparkles } from 'lucide-react'
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "Gallery", href: "#gallery" },
    { name: "Reviews", href: "#reviews" },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/70 backdrop-blur-md shadow-sm py-2" : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary/20 p-2 rounded-full backdrop-blur-sm border border-white/30 group-hover:bg-primary/30 transition-colors">
            <Sparkles className="h-6 w-6 text-primary" />
          </div>
          <span className={`font-bold text-lg md:text-xl tracking-tight ${isScrolled ? "text-foreground" : "text-foreground md:text-white md:text-shadow-lg"}`}>
            Sheila Demons
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-sm font-medium hover:text-primary transition-colors ${
                isScrolled ? "text-foreground" : "text-white text-shadow"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Button 
            asChild
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold rounded-full px-6 shadow-lg hover:shadow-xl transition-all"
          >
            <Link href="#book">Book Cleaning</Link>
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-xl border-b border-white/20 p-4 flex flex-col gap-4 shadow-xl animate-in slide-in-from-top-5">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-lg font-medium text-foreground py-2 border-b border-gray-100"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Button className="w-full bg-secondary text-secondary-foreground" asChild>
            <Link href="#book" onClick={() => setIsMobileMenuOpen(false)}>Book Now</Link>
          </Button>
        </div>
      )}
    </nav>
  )
}
