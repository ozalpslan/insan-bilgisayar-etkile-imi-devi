"use client"

import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ShoppingCart, Star } from 'lucide-react'

const products = [
  { id: 1, name: 'Profesyonel Tuval Seti (3\'lü)', brand: 'Güven Sanat', price: '450.00', image: '/canvas.png', rating: 4.8 },
  { id: 2, name: 'Sennelier Yağlı Boya 40ml', brand: 'Sennelier', price: '185.50', image: 'https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=800&auto=format&fit=crop', rating: 4.9 },
  { id: 3, name: 'Da Vinci No:4 Samur Fırça', brand: 'Da Vinci', price: '210.00', image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=800&auto=format&fit=crop', rating: 4.7 },
  { id: 4, name: 'Arches Sulu Boya Bloğu', brand: 'Arches', price: '320.00', image: 'https://images.unsplash.com/photo-1541123351549-ce8ebc30ad3c?q=80&w=800&auto=format&fit=crop', rating: 4.9 },
]

export default function ProductList() {
  return (
    <section className="container py-12">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-foreground">Öne Çıkan Ürünler</h2>
        <button className="text-primary font-semibold hover:underline">Tümünü Gör</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group bg-white rounded-2xl border border-border p-4 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300"
          >
            {/* Product Image */}
            <div className="aspect-square relative rounded-xl overflow-hidden mb-4 bg-gray-50">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <button 
                aria-label="Wishlist"
                className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full text-foreground hover:text-accent transition-colors shadow-sm"
              >
                <Star className="w-4 h-4" />
              </button>
            </div>

            {/* Product Details */}
            <div className="space-y-1 mb-6">
              <p className="text-xs font-semibold text-muted uppercase tracking-wider">{product.brand}</p>
              <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                {product.name}
              </h3>
              <div className="flex items-center gap-1">
                <div className="flex text-yellow-500">
                   {[...Array(5)].map((_, i) => (
                     <Star key={i} className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`} />
                   ))}
                </div>
                <span className="text-xs text-muted font-medium">{product.rating}</span>
              </div>
            </div>

            {/* Price and Add to Cart */}
            <div className="flex items-center justify-between gap-4">
              <div className="text-xl font-bold text-foreground">
                ₺{product.price}
              </div>
              <button 
                className="flex-1 bg-primary hover:bg-primary/90 text-white py-3 px-4 rounded-xl flex items-center justify-center gap-2 font-bold text-sm transition-all active:scale-95"
              >
                <ShoppingCart className="w-4 h-4" />
                Sepete Ekle
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
