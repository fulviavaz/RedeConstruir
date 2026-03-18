import { motion } from 'motion/react';
import { Building2 } from 'lucide-react';
import { Link } from 'react-router';

interface CityCardProps {
  city: string;
  slug: string;
  storeCount: number;
  index: number;
}

export function CityCard({ city, slug, storeCount, index }: CityCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-250"
    >
      <Link to={`/lojas/sao-paulo/${slug}`} className="block">
        {/* Header azul */}
        <div className="bg-[#0A3D91] hover:bg-[#083170] transition-colors px-6 py-4">
          <h3 className="text-white font-semibold flex items-center gap-2">
            <Building2 className="w-5 h-5" />
            {city}
          </h3>
        </div>

        {/* Body branco */}
        <div className="bg-white p-6">
          <p className="text-gray-600 mb-4">
            {storeCount} {storeCount === 1 ? 'Loja Associada' : 'Lojas Associadas'}
          </p>
          <button className="w-full border-2 border-[#0A3D91] text-[#0A3D91] hover:bg-[#FFC400] hover:border-[#FFC400] hover:text-[#0A3D91] py-3 px-6 rounded-lg font-semibold transition-all duration-200">
            Ver {storeCount === 1 ? 'Loja' : 'Lojas'}
          </button>
        </div>
      </Link>
    </motion.div>
  );
}
