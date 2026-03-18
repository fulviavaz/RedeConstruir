import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

export function WhatsAppButton() {
  const whatsappNumber = '5511934066175'; // Formato internacional sem caracteres especiais
  const message = encodeURIComponent('Olá! Gostaria de saber mais sobre como me tornar um associado da Rede Construir.');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0, x: 20 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      transition={{ delay: 0.5 }}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-28 right-8 z-50 bg-gradient-to-br from-[#0A3D91] to-[#0B4BA8] text-white px-6 py-4 rounded-full shadow-[0_8px_30px_rgba(10,61,145,0.4)] hover:shadow-[0_12px_40px_rgba(10,61,145,0.6)] flex items-center gap-3 transition-all duration-300 group"
    >
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <MessageCircle className="w-6 h-6" fill="currentColor" />
      </motion.div>
      
      <span className="font-semibold whitespace-nowrap text-sm md:text-base">
        Seja um Associado
      </span>

      {/* Pulse effect */}
      <motion.div
        className="absolute inset-0 rounded-full bg-white/20"
        animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </motion.a>
  );
}