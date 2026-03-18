import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface BenefitCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
}

export function BenefitCard({ icon: Icon, title, description, index }: BenefitCardProps) {
  const isEven = index % 2 === 0;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        delay: index * 0.08,
        duration: 0.5,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ 
        y: -12,
        scale: 1.02,
        transition: { duration: 0.2 }
      }}
      className={`p-8 rounded-2xl transition-all duration-300 group relative overflow-hidden border ${
        isEven ? 'bg-white border-gray-100' : 'bg-gradient-to-br from-[#F0F5FF] to-white border-[#0A3D91]/10'
      } hover:shadow-[0_20px_60px_rgba(10,61,145,0.15)] hover:border-[#FFC400]`}
    >
      {/* Gradient Overlay on Hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FFC400]/0 to-[#FFC400]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="relative z-10">
        <motion.div 
          className="mb-6 w-16 h-16 rounded-xl bg-gradient-to-br from-[#0A3D91] to-[#0B4BA8] flex items-center justify-center group-hover:shadow-lg transition-all duration-300"
          whileHover={{ rotate: [0, -10, 10, -10, 0] }}
          transition={{ duration: 0.5 }}
        >
          <Icon 
            className="w-8 h-8 text-[#FFC400]" 
            strokeWidth={2}
          />
        </motion.div>
        
        <h3 className="mb-3 text-[#0A3D91] group-hover:text-[#0A3D91] transition-colors">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
        
        {/* Decorative Element */}
        <motion.div
          className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[#FFC400] to-[#0A3D91] w-0 group-hover:w-full transition-all duration-500"
        />
      </div>
    </motion.div>
  );
}