import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

interface TestimonialCardProps {
  image: string;
  name: string;
  city: string;
  testimonial: string;
}

export function TestimonialCard({ image, name, city, testimonial }: TestimonialCardProps) {
  return (
    <div className="px-4 flex items-center justify-center min-h-[400px]">
      <motion.div 
        className="bg-white rounded-2xl p-8 md:p-10 shadow-xl max-w-4xl mx-auto relative overflow-hidden border border-gray-100 w-full h-[380px] flex flex-col"
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.3 }}
      >
        {/* Decorative Quote Icon */}
        <div className="absolute top-6 right-6 opacity-10">
          <Quote className="w-24 h-24 text-[#FFC400]" />
        </div>
        
        {/* Gradient Accent */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#0A3D91] via-[#FFC400] to-[#0A3D91]" />
        
        <div className="flex flex-col md:flex-row gap-8 items-center md:items-start relative z-10 flex-1">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <img 
              src={image} 
              alt={name}
              className="w-28 h-28 rounded-full object-cover flex-shrink-0 border-4 border-[#FFC400] shadow-lg"
            />
          </motion.div>
          
          <div className="flex-1 text-center md:text-left flex flex-col justify-between h-full">
            <div>
              <Quote className="w-10 h-10 text-[#FFC400] mb-4 mx-auto md:mx-0" />
              
              <p className="text-gray-700 text-lg mb-6 leading-relaxed italic font-medium">
                "{testimonial}"
              </p>
            </div>
            
            <div className="border-t border-gray-200 pt-4 mt-auto">
              <p className="font-bold text-[#0A3D91] text-xl mb-1">{name}</p>
              <p className="text-gray-500 flex items-center justify-center md:justify-start gap-1">
                <span className="w-2 h-2 bg-[#FFC400] rounded-full"></span>
                {city}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}