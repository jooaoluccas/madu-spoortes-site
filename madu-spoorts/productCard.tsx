import { MessageCircle } from 'lucide-react';
import { Button } from './ui/button';
interface ProductCardProps {
  image: string;
  number: string;
  viewMode: 'grid' | 'list';
}
export function ProductCard({ image, number, viewMode }: ProductCardProps) {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      `Olá! Gostaria de saber mais sobre o Produto ${number}`
    );
    window.open(`https://wa.me/5511977101497?text=${message}`, '_blank');
  };
  if (viewMode === 'list') {
    return (
      <div className="flex flex-col sm:flex-row gap-4 bg-gradient-to-br from-[#171717] to-[#0f0f0f] rounded-lg overflow-hidden border border-[#2e2e2e] hover:border-[#d9a520]/50 transition-all shadow-[0_8px_30px_-8px_rgba(0,0,0,0.4)]">
        <div className="sm:w-48 h-64 sm:h-auto relative overflow-hidden">
          <img
            src={image}
            alt={`Produto ${number} - Roupa de Academia MaduSports`}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 left-4 bg-[#d9a520] text-[#0a0a0a] px-3 py-1 rounded-full text-sm font-bold">
            {number}
          </div>
        </div>
        <div className="flex-1 p-6 flex flex-col justify-center">
          <h3 className="text-xl font-bold text-[#f5f4f0] mb-2 font-['Playfair_Display']">
            Produto {number}
          </h3>
          <p className="text-[#f5f4f0]/70 mb-4">
            Roupa de Academia Premium MaduSports
          </p>
          <Button
            onClick={handleWhatsAppClick}
            className="bg-gradient-to-r from-[#16a34a] to-[#22c55e] text-white hover:opacity-90 cursor-pointer w-full sm:w-auto shadow-[0_4px_15px_-3px_rgba(37,211,102,0.4)]"
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            Clique para mais informações
          </Button>
        </div>
      </div>
    );
  }
  return (
    <div className="group relative bg-gradient-to-br from-[#171717] to-[#0f0f0f] rounded-lg overflow-hidden border border-[#2e2e2e] hover:border-[#d9a520]/50 transition-all shadow-[0_8px_30px_-8px_rgba(0,0,0,0.4)] hover:shadow-[0_4px_30px_-5px_rgba(217,165,32,0.25)]">
      <div className="absolute top-4 left-4 bg-[#d9a520] text-[#0a0a0a] px-3 py-1 rounded-full text-sm font-bold z-10">
        {number}
      </div>
      <div className="aspect-[3/4] overflow-hidden">
        <img
          src={image}
          alt={`Produto ${number} - Roupa de Academia MaduSports`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      <div className="p-4 absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform">
        <Button
          onClick={handleWhatsAppClick}
          className="bg-gradient-to-r from-[#16a34a] to-[#22c55e] text-white hover:opacity-90 cursor-pointer w-full shadow-[0_4px_15px_-3px_rgba(37,211,102,0.4)]"
        >
          <MessageCircle className="w-4 h-4 mr-2" />
          Clique para mais informações
        </Button>
      </div>
    </div>
  );
}