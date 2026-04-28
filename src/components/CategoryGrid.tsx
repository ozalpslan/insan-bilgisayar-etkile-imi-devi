"use client"

import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Palette, Scissors, PenTool, Layout } from 'lucide-react'

const categories = [
  { id: 1, name: 'Akrilik Boyalar', icon: Palette, image: '/acrylic.png', count: '120+ Ürün' },
  { id: 2, name: 'Maket Setleri', icon: Scissors, image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=800&auto=format&fit=crop', count: '85+ Ürün' },
  { id: 3, name: 'Kaligrafi', icon: PenTool, image: 'https://images.unsplash.com/photo-1583225214464-92762327de0f?q=80&w=800&auto=format&fit=crop', count: '45+ Ürün' },
  { id: 4, name: 'Şövaleler', icon: Layout, image: 'https://images.unsplash.com/photo-1541123351549-ce8ebc30ad3c?q=80&w=800&auto=format&fit=crop', count: '30+ Ürün' },
]

export default function CategoryGrid() {
  return (
    <section className="container py-12">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-foreground">Günün Popüler Kategorileri</h2>
        <button className="text-primary font-semibold hover:underline">Tümünü Gör</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat, index) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="relative group cursor-pointer overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all duration-300 border border-border"
          >
            <div className="aspect-[4/5] relative">
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              <div className="absolute bottom-0 left-0 p-6 w-full text-white">
                <div className="bg-white/20 backdrop-blur-md w-fit p-2 rounded-lg mb-3">
                   <cat.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-1">{cat.name}</h3>
                <p className="text-sm text-white/70">{cat.count}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
