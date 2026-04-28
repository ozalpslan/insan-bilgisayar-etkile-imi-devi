import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CategoryGrid from "@/components/CategoryGrid";
import ProductList from "@/components/ProductList";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Hero />
        
        {/* Why Choose Us / Trust Badges Section */}
        <section className="bg-white border-y border-border py-8">
          <div className="container flex flex-wrap justify-between gap-8 md:gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-primary">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <div>
                <h4 className="font-bold text-sm">Güvenli Alışveriş</h4>
                <p className="text-xs text-muted">256-bit SSL Koruma</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-primary">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              </div>
              <div>
                <h4 className="font-bold text-sm">Hızlı Teslimat</h4>
                <p className="text-xs text-muted">Aynı Gün Kargo</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-primary">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>
              </div>
              <div>
                <h4 className="font-bold text-sm">Taksit Seçenekleri</h4>
                <p className="text-xs text-muted">Tüm Kartlara Vade Farksız</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-primary">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
              </div>
              <div>
                <h4 className="font-bold text-sm">Mağazadan Teslim</h4>
                <p className="text-xs text-muted">Karaköy Mağazamızdan</p>
              </div>
            </div>
          </div>
        </section>

        <CategoryGrid />
        
        {/* Promotional Banner */}
        <section className="container py-8">
          <div className="bg-primary rounded-[2rem] p-8 md:p-12 relative overflow-hidden group">
            <div className="relative z-10 max-w-lg">
              <h3 className="text-white text-3xl md:text-4xl font-bold mb-4">Yeni Sezon Kaligrafi <br/>Setleri Geldi!</h3>
              <p className="text-white/80 mb-6 font-medium">Başlangıçtan ileri seviyeye kadar tüm setlerde %20 indirim fırsatını kaçırmayın.</p>
              <button className="bg-white text-primary hover:bg-gray-100 px-8 py-3 rounded-full font-bold transition-all transform hover:scale-105">
                Şimdi Keşfet
              </button>
            </div>
            {/* Abstract decorative circles */}
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-1000" />
            <div className="absolute -bottom-10 right-10 w-40 h-40 bg-accent/20 rounded-full blur-2xl group-hover:-translate-x-10 transition-transform duration-1000" />
          </div>
        </section>

        <ProductList />

        {/* Newsletter / Blog Preview maybe? I'll keep it simple as requested */}
      </main>
      <Footer />
    </div>
  );
}
