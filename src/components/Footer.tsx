"use client"

import React from 'react'
import Link from 'next/link'
import { Globe, Camera, MessageCircle, Video, Mail, Phone, MapPin, Send } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-border mt-20">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand and Newsletter */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-white font-bold text-lg">
                G
              </div>
              <span className="text-xl font-bold tracking-tight text-foreground">
                Güven<span className="text-primary">Sanat</span>
              </span>
            </Link>
            <p className="text-sm text-muted leading-relaxed">
              1995'ten beri sanatçıların, hobiseverlerin ve genç yeteneklerin yanındayız. En kaliteli malzemelerle dünyanızı renklendirmeye devam ediyoruz.
            </p>
            <div className="flex gap-4">
              {[Globe, Camera, MessageCircle, Video].map((Icon, idx) => (
                <Link key={idx} href="#" className="p-2 bg-gray-100 rounded-full text-muted hover:text-primary hover:bg-primary/10 transition-all">
                  <Icon className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-lg font-bold mb-6">Müşteri Hizmetleri</h4>
            <ul className="space-y-4">
              {['Sıkça Sorulan Sorular', 'Teslimat ve İade', 'Kullanım Koşulları', 'Gizlilik Politikası', 'KVKK Aydınlatma Metni'].map((link) => (
                <li key={link}>
                  <Link href="#" className="text-sm text-muted hover:text-primary transition-colors">{link}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Hızlı Bağlantılar</h4>
            <ul className="space-y-4">
              {['Hakkımızda', 'Mağazalarımız', 'Atölyeler', 'Markalar', 'İletişim'].map((link) => (
                <li key={link}>
                  <Link href="#" className="text-sm text-muted hover:text-primary transition-colors">{link}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact and Newsletter */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold mb-2">Bültene Abone Ol</h4>
            <p className="text-sm text-muted">Kampanyalardan ve yeni ürünlerden ilk siz haberdar olun.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="E-posta adresiniz"
                className="w-full pl-4 pr-12 py-3 bg-gray-100 rounded-xl border-none focus:bg-white focus:ring-2 focus:ring-primary/20 transition-all text-sm outline-none"
              />
              <button className="absolute right-2 top-2 p-1.5 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                <Send className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3 pt-4">
              <div className="flex items-center gap-3 text-sm text-muted">
                <Phone className="w-4 h-4 text-primary" />
                <span>+90 (212) 123 45 67</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted">
                <Mail className="w-4 h-4 text-primary" />
                <span>info@guvensanat.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted">
                <MapPin className="w-4 h-4 text-primary" />
                <span>Karaköy, İstanbul, Türkiye</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-border bg-gray-50/50">
        <div className="container py-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted">
            © 2024 Güven Sanat. Tüm hakları saklıdır.
          </p>
          <div className="flex items-center gap-6">
            <div className="flex gap-2">
               {/* Visual credit card icons would go here, using placeholders for now */}
               <div className="w-8 h-5 bg-gray-200 rounded" />
               <div className="w-8 h-5 bg-gray-200 rounded" />
               <div className="w-8 h-5 bg-gray-200 rounded" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
