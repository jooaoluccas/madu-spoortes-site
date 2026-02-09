import { Award, Truck, Shield, Headphones } from 'lucide-react';
const features = [
  {
    icon: Award,
    title: 'Qualidade Premium',
    description: 'Tecidos selecionados que garantem durabilidade e conforto durante seus treinos.',
  },
  {
    icon: Truck,
    title: 'Entrega Rápida',
    description: 'Enviamos para todo o Brasil com agilidade e segurança.',
  },
  {
    icon: Shield,
    title: 'Garantia de Satisfação',
    description: 'Sua satisfação é nossa prioridade. Trocas e devoluções facilitadas.',
  },
  {
    icon: Headphones,
    title: 'Atendimento Personalizado',
    description: 'Tire todas suas dúvidas diretamente pelo WhatsApp.',
  },
];
export function Features() {
  return (
    <section id="sobre" className="py-20 px-4 bg-[#0a0a0a] border-t border-[#2e2e2e]">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#f5f4f0] mb-4 font-['Playfair_Display']">
            Por que MaduSports?
          </h2>
          <p className="text-[#f5f4f0]/70">
            Comprometidos em oferecer o melhor para você e seu treino
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-gradient-to-br from-[#171717] to-[#0f0f0f] p-6 rounded-lg border border-[#2e2e2e] hover:border-[#d9a520]/50 transition-all shadow-[0_8px_30px_-8px_rgba(0,0,0,0.4)]"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-[#d9a520] to-[#dbbd70] rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-[#0a0a0a]" />
                </div>
                <h3 className="text-xl font-bold text-[#f5f4f0] mb-2 font-['Playfair_Display']">
                  {feature.title}
                </h3>
                <p className="text-[#f5f4f0]/70">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}