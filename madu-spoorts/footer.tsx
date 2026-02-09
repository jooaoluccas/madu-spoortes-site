import { Heart } from 'lucide-react';
export function Footer() {
  return (
    <footer className="bg-[#121212] border-t border-[#2e2e2e] py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h3 className="text-2xl font-bold text-[#d9a520] mb-2 font-['Playfair_Display']">
              MaduSports
            </h3>
            <p className="text-[#f5f4f0]/70 text-sm">Roupas de academia premium</p>
            <p className="text-[#f5f4f0]/70 text-sm">(11) 97710-1497</p>
          </div>
          <div className="text-center md:text-right">
            <p className="text-[#f5f4f0]/70 text-sm mb-2">
              © 2026 MaduSports. Todos os direitos reservados.
            </p>
            <p className="text-[#f5f4f0]/70 text-sm flex items-center justify-center md:justify-end gap-1">
              Feito com <Heart className="w-4 h-4 text-red-500 fill-red-500" /> em São Paulo
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}