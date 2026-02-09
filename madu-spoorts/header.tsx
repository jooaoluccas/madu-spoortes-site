import { useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { Button } from './ui/button';
export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-sm border-b border-[#2e2e2e]">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <h1 className="text-2xl font-bold text-[#d9a520] font-['Playfair_Display']">
            MaduSports
          </h1>
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('catalogo')}
              className="text-[#f5f4f0] hover:text-[#d9a520] transition-colors cursor-pointer"
            >
              Catálogo
            </button>
            <button
              onClick={() => scrollToSection('sobre')}
              className="text-[#f5f4f0] hover:text-[#d9a520] transition-colors cursor-pointer"
            >
              Sobre
            </button>
            <button
              onClick={() => scrollToSection('contato')}
              className="text-[#f5f4f0] hover:text-[#d9a520] transition-colors cursor-pointer"
            >
              Contato
            </button>
            <a
              href="https://wa.me/5511977101497"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-gradient-to-r from-[#16a34a] to-[#22c55e] text-white hover:opacity-90 cursor-pointer">
                <MessageCircle className="w-4 h-4 mr-2" />
                WhatsApp
              </Button>
            </a>
          </nav>
          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-[#f5f4f0] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-[#2e2e2e]">
            <nav className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection('catalogo')}
                className="text-[#f5f4f0] hover:text-[#d9a520] transition-colors text-left cursor-pointer"
              >
                Catálogo
              </button>
              <button
                onClick={() => scrollToSection('sobre')}
                className="text-[#f5f4f0] hover:text-[#d9a520] transition-colors text-left cursor-pointer"
              >
                Sobre
              </button>
              <button
                onClick={() => scrollToSection('contato')}
                className="text-[#f5f4f0] hover:text-[#d9a520] transition-colors text-left cursor-pointer"
              >
                Contato
              </button>
              <a
                href="https://wa.me/5511977101497"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
              >
                <Button className="w-full bg-gradient-to-r from-[#16a34a] to-[#22c55e] text-white hover:opacity-90 cursor-pointer">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Falar no WhatsApp
                </Button>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}