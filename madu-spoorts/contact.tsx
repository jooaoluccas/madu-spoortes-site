import { Phone, Clock, MapPin, MessageCircle } from 'lucide-react';
import { Button } from './ui/button';
export function Contact() {
  return (
    <section id="contato" className="py-20 px-4 bg-gradient-to-b from-[#0a0a0a] to-[#141414]">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#f5f4f0] mb-4 font-['Playfair_Display']">
            Fale Conosco
          </h2>
          <p className="text-[#f5f4f0]/70">
            Estamos prontos para atender você! Entre em contato pelo WhatsApp e tire todas as suas dúvidas sobre nossos produtos.
          </p>
        </div>
        <div className="bg-gradient-to-br from-[#171717] to-[#0f0f0f] rounded-lg p-8 border border-[#2e2e2e] shadow-[0_8px_30px_-8px_rgba(0,0,0,0.4)]">
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-[#d9a520]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-[#d9a520]" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#f5f4f0] mb-1 font-['Playfair_Display']">
                  Telefone
                </h3>
                <p className="text-[#f5f4f0]/70">(11) 97710-1497</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-[#d9a520]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-[#d9a520]" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#f5f4f0] mb-1 font-['Playfair_Display']">
                  Horário
                </h3>
                <p className="text-[#f5f4f0]/70">Seg - Sáb, 9h - 18h</p>
              </div>
            </div>
            <div className="flex items-start gap-4 md:col-span-2">
              <div className="w-12 h-12 bg-[#d9a520]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-[#d9a520]" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#f5f4f0] mb-1 font-['Playfair_Display']">
                  Localização
                </h3>
                <p className="text-[#f5f4f0]/70">São Paulo, SP</p>
              </div>
            </div>
          </div>
          <a
            href="https://wa.me/5511977101497"
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <Button className="w-full bg-gradient-to-r from-[#16a34a] to-[#22c55e] text-white hover:opacity-90 cursor-pointer py-6 text-lg shadow-[0_4px_15px_-3px_rgba(37,211,102,0.4)]">
              <MessageCircle className="w-5 h-5 mr-2" />
              Chamar no WhatsApp
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}