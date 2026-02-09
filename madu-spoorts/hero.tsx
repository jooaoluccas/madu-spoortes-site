import { ChevronDown } from 'lucide-react';
import { Button } from './ui/button';
export function Hero() {
  const scrollToCatalog = () => {
    const catalog = document.getElementById('catalogo');
    if (catalog) {
      catalog.scrollIntoView({ behavior: 'smooth' });
    }
  };
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background gradient effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] to-[#141414]" />
      {/* Decorative gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#d9a520]/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#d9a520]/5 rounded-full blur-[120px]" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 bg-[#d9a520]/10 border border-[#d9a520]/20 rounded-full text-[#d9a520] text-sm font-medium">
              Coleção Exclusiva
            </span>
          </div>
          <h2 className="text-5xl md:text-7xl font-bold text-[#f5f4f0] mb-6 font-['Playfair_Display'] leading-tight">
            Vista-se com<br />
            <span className="text-[#d9a520]">Elegância</span>
          </h2>
          <p className="text-xl text-[#f5f4f0]/80 mb-8 max-w-2xl mx-auto">
            Descubra nossa coleção premium de roupas de academia. Qualidade, conforto e estilo para seu treino.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={scrollToCatalog}
              className="bg-gradient-to-r from-[#d9a520] to-[#dbbd70] text-[#0a0a0a] font-semibold px-8 py-6 text-lg hover:opacity-90 cursor-pointer shadow-[0_4px_30px_-5px_rgba(217,165,32,0.25)]"
            >
              Ver Catálogo
            </Button>
            <Button
              onClick={scrollToCatalog}
              variant="outline"
              className="border-[#d9a520]/30 text-[#f5f4f0] hover:bg-[#d9a520]/10 px-8 py-6 text-lg cursor-pointer"
            >
              Explorar
            </Button>
          </div>
          <div className="mt-12 text-center">
            <p className="text-[#d9a520] text-sm font-medium mb-2">51 Peças Exclusivas</p>
          </div>
        </div>
      </div>
      {/* Scroll indicator */}
      <button
        onClick={scrollToCatalog}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer animate-bounce"
      >
        <ChevronDown className="w-8 h-8 text-[#d9a520]" />
      </button>
    </section>
  );
}