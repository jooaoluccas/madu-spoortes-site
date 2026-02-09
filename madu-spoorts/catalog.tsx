import { useState } from 'react';
import { Grid, List } from 'lucide-react';
import { ProductCard } from './ProductCard';
import { Button } from './ui/button';
const products = [
  { id: 1, image: 'https://workout-wear-7.preview.emergentagent.com/products/01868-og.webp', number: '01' },
  { id: 2, image: 'https://workout-wear-7.preview.emergentagent.com/products/02294-lg.webp', number: '02' },
  { id: 3, image: 'https://workout-wear-7.preview.emergentagent.com/products/06804-lg.webp', number: '03' },
  { id: 4, image: 'https://workout-wear-7.preview.emergentagent.com/products/07465-lg.webp', number: '04' },
  { id: 5, image: 'https://workout-wear-7.preview.emergentagent.com/products/09578-lg.webp', number: '05' },
  { id: 6, image: 'https://workout-wear-7.preview.emergentagent.com/products/10217-lg.webp', number: '06' },
  { id: 7, image: 'https://workout-wear-7.preview.emergentagent.com/products/16054-lg.webp', number: '07' },
  { id: 8, image: 'https://workout-wear-7.preview.emergentagent.com/products/16237-og.webp', number: '08' },
  { id: 9, image: 'https://workout-wear-7.preview.emergentagent.com/products/16391-lg.webp', number: '09' },
  { id: 10, image: 'https://workout-wear-7.preview.emergentagent.com/products/16628-lg.webp', number: '10' },
  { id: 11, image: 'https://workout-wear-7.preview.emergentagent.com/products/19115-lg.webp', number: '11' },
  { id: 12, image: 'https://workout-wear-7.preview.emergentagent.com/products/20171-og.webp', number: '12' },
  { id: 13, image: 'https://workout-wear-7.preview.emergentagent.com/products/21095-lg.webp', number: '13' },
  { id: 14, image: 'https://workout-wear-7.preview.emergentagent.com/products/21271-lg.webp', number: '14' },
  { id: 15, image: 'https://workout-wear-7.preview.emergentagent.com/products/24105-lg.webp', number: '15' },
  { id: 16, image: 'https://workout-wear-7.preview.emergentagent.com/products/24630-lg.webp', number: '16' },
  { id: 17, image: 'https://workout-wear-7.preview.emergentagent.com/products/27021-lg.webp', number: '17' },
  { id: 18, image: 'https://workout-wear-7.preview.emergentagent.com/products/27680-lg.webp', number: '18' },
  { id: 19, image: 'https://workout-wear-7.preview.emergentagent.com/products/28839-lg.webp', number: '19' },
  { id: 20, image: 'https://workout-wear-7.preview.emergentagent.com/products/30729-lg.webp', number: '20' },
  { id: 21, image: 'https://workout-wear-7.preview.emergentagent.com/products/38217-lg.webp', number: '21' },
  { id: 22, image: 'https://workout-wear-7.preview.emergentagent.com/products/39294-lg.webp', number: '22' },
  { id: 23, image: 'https://workout-wear-7.preview.emergentagent.com/products/39909-og.webp', number: '23' },
  { id: 24, image: 'https://workout-wear-7.preview.emergentagent.com/products/44258-lg.webp', number: '24' },
  { id: 25, image: 'https://workout-wear-7.preview.emergentagent.com/products/51583-og.webp', number: '25' },
  { id: 26, image: 'https://workout-wear-7.preview.emergentagent.com/products/53762-lg.webp', number: '26' },
  { id: 27, image: 'https://workout-wear-7.preview.emergentagent.com/products/58885-lg.webp', number: '27' },
  { id: 28, image: 'https://workout-wear-7.preview.emergentagent.com/products/59762-lg.webp', number: '28' },
  { id: 29, image: 'https://workout-wear-7.preview.emergentagent.com/products/60256-lg.webp', number: '29' },
  { id: 30, image: 'https://workout-wear-7.preview.emergentagent.com/products/61160-lg.webp', number: '30' },
  { id: 31, image: 'https://workout-wear-7.preview.emergentagent.com/products/65542-lg.webp', number: '31' },
  { id: 32, image: 'https://workout-wear-7.preview.emergentagent.com/products/65903-lg.webp', number: '32' },
  { id: 33, image: 'https://workout-wear-7.preview.emergentagent.com/products/66575-lg.webp', number: '33' },
  { id: 34, image: 'https://workout-wear-7.preview.emergentagent.com/products/67633-og.webp', number: '34' },
  { id: 35, image: 'https://workout-wear-7.preview.emergentagent.com/products/67864-lg.webp', number: '35' },
  { id: 36, image: 'https://workout-wear-7.preview.emergentagent.com/products/68064-lg.webp', number: '36' },
  { id: 37, image: 'https://workout-wear-7.preview.emergentagent.com/products/69150-lg.webp', number: '37' },
  { id: 38, image: 'https://workout-wear-7.preview.emergentagent.com/products/69236-lg.webp', number: '38' },
  { id: 39, image: 'https://workout-wear-7.preview.emergentagent.com/products/72019-lg.webp', number: '39' },
  { id: 40, image: 'https://workout-wear-7.preview.emergentagent.com/products/73961-lg.webp', number: '40' },
  { id: 41, image: 'https://workout-wear-7.preview.emergentagent.com/products/77117-lg.webp', number: '41' },
  { id: 42, image: 'https://workout-wear-7.preview.emergentagent.com/products/83231-lg.webp', number: '42' },
  { id: 43, image: 'https://workout-wear-7.preview.emergentagent.com/products/83397-lg.webp', number: '43' },
  { id: 44, image: 'https://workout-wear-7.preview.emergentagent.com/products/86808-og.webp', number: '44' },
  { id: 45, image: 'https://workout-wear-7.preview.emergentagent.com/products/87817-lg.webp', number: '45' },
  { id: 46, image: 'https://workout-wear-7.preview.emergentagent.com/products/91029-lg.webp', number: '46' },
  { id: 47, image: 'https://workout-wear-7.preview.emergentagent.com/products/94313-lg.webp', number: '47' },
  { id: 48, image: 'https://workout-wear-7.preview.emergentagent.com/products/94356-lg.webp', number: '48' },
  { id: 49, image: 'https://workout-wear-7.preview.emergentagent.com/products/95472-lg.webp', number: '49' },
  { id: 50, image: 'https://workout-wear-7.preview.emergentagent.com/products/95636-lg.webp', number: '50' },
  { id: 51, image: 'https://workout-wear-7.preview.emergentagent.com/products/99915-lg.webp', number: '51' },
];
export function Catalog() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  return (
    <section id="catalogo" className="py-20 px-4 bg-gradient-to-b from-[#0a0a0a] to-[#141414]">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#f5f4f0] mb-4 font-['Playfair_Display']">
            Nosso Catálogo
          </h2>
          <p className="text-[#f5f4f0]/70 mb-8">
            Clique em qualquer peça para falar diretamente conosco pelo WhatsApp
          </p>
          <div className="flex justify-center gap-2 mb-8">
            <Button
              onClick={() => setViewMode('grid')}
              variant={viewMode === 'grid' ? 'default' : 'outline'}
              className={`cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-[#d9a520] text-[#0a0a0a]'
                  : 'border-[#2e2e2e] text-[#f5f4f0] hover:bg-[#d9a520]/10'
              }`}
            >
              <Grid className="w-4 h-4 mr-2" />
              Grade
            </Button>
            <Button
              onClick={() => setViewMode('list')}
              variant={viewMode === 'list' ? 'default' : 'outline'}
              className={`cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-[#d9a520] text-[#0a0a0a]'
                  : 'border-[#2e2e2e] text-[#f5f4f0] hover:bg-[#d9a520]/10'
              }`}
            >
              <List className="w-4 h-4 mr-2" />
              Lista
            </Button>
          </div>
        </div>
        <div
          className={
            viewMode === 'grid'
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
              : 'flex flex-col gap-6 max-w-4xl mx-auto'
          }
        >
          {products.map((product) => (
            <ProductCard
              key={product.id}
              image={product.image}
              number={product.number}
              viewMode={viewMode}
            />
          ))}
        </div>
        <div className="text-center mt-12">
          <p className="text-[#f5f4f0]/70">
            Mostrando {products.length} de {products.length} produtos
          </p>
        </div>
      </div>
    </section>
  );
}