import { motion } from 'motion/react';

interface TimelineStepProps {
  number: number;
  title: string;
  description: string;
  index: number;
}

export function TimelineStep({ number, title, description, index }: TimelineStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.8 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ 
        delay: index * 0.15,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ y: -8 }}
      className="flex-1 min-w-[250px] relative group"
    >
      <div className="text-center">
        <div className="mb-6 flex justify-center">
          <motion.div 
            className="w-20 h-20 rounded-full border-4 border-[#0A3D91] flex items-center justify-center bg-gradient-to-br from-white to-[#F0F5FF] shadow-lg group-hover:shadow-2xl group-hover:border-[#FFC400] transition-all duration-300 relative z-20"
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.6, type: "spring" }}
          >
            <span className="text-3xl font-bold text-[#0A3D91] group-hover:text-[#FFC400] transition-colors duration-300">{number}</span>
          </motion.div>
        </div>
        
        <h3 className="mb-3 text-[#0A3D91] group-hover:text-[#FFC400] transition-colors duration-300">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
        
        {/* Decorative Glow Effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-24 bg-[#FFC400]/0 group-hover:bg-[#FFC400]/20 rounded-full blur-2xl transition-all duration-500" />
      </div>
    </motion.div>
  );
}