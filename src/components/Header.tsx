"use client"

import React, { useState } from 'react'
import Link from 'next/link'
import { Search, ShoppingCart, User, Menu, X, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const navItems = [
  { name: 'Sanatsal', href: '#' },
  { name: 'Hobi', href: '#' },
  { name: 'Maket', href: '#' },
  { name: 'Kırtasiye', href: '#' },
  { name: 'Markalar', href: '#' },
  { name: 'Kampanyalar', href: '#', highlight: true },
]

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchFocused, setSearchFocused] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-border">
      {/* Top Header */}
      <div className="container py-4 flex items-center justify-between gap-4 md:gap-8">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0">
          <div className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl group-hover:rotate-12 transition-transform">
              G
            </div>
            <span className="text-xl md:text-2xl font-bold tracking-tight text-foreground">
              Güven<span className="text-primary">Sanat</span>
            </span>
          </div>
        </Link>

        {/* Search Bar - Desktop */}
        <div className="hidden md:flex flex-1 max-w-2xl relative">
          <div className={`relative w-full flex items-center transition-all duration-300 ${searchFocused ? 'ring-2 ring-primary/20 scale-[1.01]' : ''}`}>
             <Search className="absolute left-4 w-5 h-5 text-muted pointer-events-none" />
             <input
               type="text"
               placeholder="Sanat malzemesi, hobi ürünü veya marka arayın..."
               className="w-full pl-12 pr-4 py-3 bg-gray-100 rounded-full border-none focus:bg-white focus:outline-none text-foreground text-sm transition-colors"
               onFocus={() => setSearchFocused(true)}
               onBlur={() => setSearchFocused(false)}
             />
          </div>
        </div>

        {/* User Actions */}
        <div className="flex items-center gap-2 md:gap-4">
          <button className="p-2 text-foreground hover:bg-gray-100 rounded-full transition-colors relative" aria-label="Giriş Yap">
            <User className="w-6 h-6" />
          </button>
          <button className="p-2 text-foreground hover:bg-gray-100 rounded-full transition-colors relative" aria-label="Sepet">
            <ShoppingCart className="w-6 h-6" />
            <span className="absolute top-1 right-1 w-5 h-5 bg-accent text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              2
            </span>
          </button>
          <button 
            className="md:hidden p-2 text-foreground hover:bg-gray-100 rounded-full transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Menü"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Navigation - Desktop */}
      <nav className="hidden md:block border-t border-border bg-white">
        <div className="container py-2">
          <ul className="flex items-center justify-center gap-8">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link 
                  href={item.href}
                  className={`text-sm font-semibold py-2 px-1 border-b-2 border-transparent transition-all hover:text-primary hover:border-primary ${item.highlight ? 'text-accent' : 'text-foreground'}`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-border overflow-hidden"
          >
            <div className="container py-4 space-y-4">
              {/* Search Bar - Mobile */}
              <div className="relative flex items-center">
                <Search className="absolute left-3 w-5 h-5 text-muted" />
                <input
                  type="text"
                  placeholder="Ara..."
                  className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-lg focus:outline-none"
                />
              </div>
              <ul className="space-y-2">
                {navItems.map((item) => (
                  <li key={item.name}>
                    <Link 
                      href={item.href}
                      className={`block py-2 text-lg font-medium ${item.highlight ? 'text-accent' : 'text-foreground'}`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
