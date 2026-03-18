import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';
import { AnimatedCounter } from './AnimatedCounter';

interface StatCardProps {
  icon: LucideIcon;
  value: number;
  suffix?: string;
  label: string;
  index: number;
}

export function StatCard({ icon: Icon, value, suffix = '', label, index }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ 
        delay: index * 0.1,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ 
        y: -8,
        scale: 1.05,
        transition: { duration: 0.2 }
      }}
      className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:border-[#FFC400] hover:bg-white/15 transition-all duration-300 group relative overflow-hidden"
    >
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FFC400]/0 to-[#FFC400]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="relative z-10">
        <motion.div
          whileHover={{ rotate: [0, -10, 10, 0] }}
          transition={{ duration: 0.5 }}
        >
          <Icon className="w-8 h-8 text-[#FFC400] mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
        </motion.div>
        
        <div className="text-3xl font-bold text-[#FFC400] mb-1">
          <AnimatedCounter value={value} suffix={suffix} />
        </div>
        
        <p className="text-white/80 text-sm group-hover:text-white transition-colors duration-300">{label}</p>
      </div>
      
      {/* Bottom Border Accent */}
      <div className="absolute bottom-0 left-0 h-1 bg-[#FFC400] w-0 group-hover:w-full transition-all duration-500" />
    </motion.div>
  );
}
