import { MessageCircle } from 'lucide-react';
export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/5511977101497"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-[#16a34a] to-[#22c55e] text-white p-4 rounded-full shadow-[0_4px_15px_-3px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform cursor-pointer flex items-center gap-2"
      aria-label="Fale conosco no WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
      <span className="hidden sm:inline font-medium">Precisa de ajuda? Fale conosco!</span>
    </a>
  );
}