"use client"

import React, { useState, useCallback, useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'

const slides = [
  {
    id: 1,
    title: "Sanatı ve Yaratıcılığı",
    accentTitle: "Hayatınıza Taşıyoruz",
    description: "Türkiye'nin en geniş sanat malzemeleri koleksiyonu ile hayallerinizi gerçeğe dönüştürün.",
    image: "/hero.png",
    cta: "Alışverişe Başla"
  },
  {
    id: 2,
    title: "Maket Tutkunları İçin",
    accentTitle: "En Detaylı Setler",
    description: "Dünyaca ünlü markaların uçak, gemi ve araç maketleri şimdi stoklarımızda.",
    image: "/slider-hobby.png",
    cta: "Maketleri Keşfet"
  },
  {
    id: 3,
    title: "Prestijli Yazım Gereçleri",
    accentTitle: "Karakterinizi Yansıtın",
    description: "Dolma kalemlerden özel tasarım defterlere kadar aradığınız her şey burada.",
    image: "/slider-stationery.png",
    cta: "Hemen İncele"
  }
]

export default function Hero() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000, stopOnInteraction: false, stopOnMouseEnter: true })
  ])
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([])

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi])
  const scrollTo = useCallback((index: number) => emblaApi && emblaApi.scrollTo(index), [emblaApi])

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelectedIndex(emblaApi.selectedScrollSnap())
  }, [emblaApi, setSelectedIndex])

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    setScrollSnaps(emblaApi.scrollSnapList())
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', onSelect)
  }, [emblaApi, setScrollSnaps, onSelect])

  return (
    <section className="container py-8 md:py-12 relative group/slider">
      <div className="overflow-hidden rounded-[2rem]" ref={emblaRef}>
        <div className="flex">
          {slides.map((slide, index) => (
            <div className="flex-[0_0_100%] min-w-0 relative h-[450px] md:h-[550px]" key={slide.id}>
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                className="object-cover"
                priority={index === 0}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent flex flex-col justify-center px-8 md:px-16 text-white text-left">
                <AnimatePresence mode="wait">
                  {selectedIndex === index && (
                    <motion.div
                      key={slide.id}
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className="max-w-xl"
                    >
                      <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4 text-white">
                        {slide.title} <br />
                        <span className="text-accent italic">{slide.accentTitle}</span>
                      </h1>
                      <p className="text-lg md:text-xl text-white/90 mb-8 max-w-lg">
                        {slide.description}
                      </p>
                      <button className="bg-accent hover:bg-accent/90 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-accent/25">
                        {slide.cta}
                        <ArrowRight className="w-5 h-5" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <button 
        className="absolute left-12 top-1/2 -translate-y-1/2 z-10 p-3 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full text-white transition-all opacity-0 group-hover/slider:opacity-100 hidden md:block"
        onClick={scrollPrev}
        aria-label="Önceki"
      >
        <ArrowLeft className="w-6 h-6" />
      </button>
      <button 
        className="absolute right-12 top-1/2 -translate-y-1/2 z-10 p-3 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full text-white transition-all opacity-0 group-hover/slider:opacity-100 hidden md:block"
        onClick={scrollNext}
        aria-label="Sonraki"
      >
        <ArrowRight className="w-6 h-6" />
      </button>

      {/* Pagination Dots */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-10">
        {scrollSnaps.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${selectedIndex === index ? 'bg-accent w-8' : 'bg-white/50 hover:bg-white'}`}
            onClick={() => scrollTo(index)}
            aria-label={`Slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
