import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, MapPin } from 'lucide-react';
import { Link } from 'react-router';
import { getCitiesWithStoreCount } from '../data/stores';

export function StoresListPage() {
  const [search, setSearch] = useState('');
  const cities = getCitiesWithStoreCount();

  const filtered = cities.filter(c =>
    c.city.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-24 pb-16">
      {/* Title */}
      <div className="max-w-[1100px] mx-auto px-6 pt-8 pb-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 bg-[#0A3D91]/10 text-[#0A3D91] px-5 py-2 rounded-full mb-5 font-semibold text-sm">
            <MapPin className="w-4 h-4" />
            Estado de São Paulo
          </div>
          <h1 className="text-[#0A3D91] text-3xl md:text-4xl font-bold mb-3">
            Lojas Associadas
          </h1>
          <p className="text-gray-500 text-lg">
            Selecione a cidade para ver as unidades disponíveis
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="relative max-w-md mx-auto mt-8"
        >
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Buscar cidade..."
            className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-[#0A3D91]/30 focus:border-[#0A3D91] transition-all"
          />
        </motion.div>
      </div>

      {/* City grid */}
      <div className="max-w-[1100px] mx-auto px-6">
        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((city, index) => (
              <motion.div
                key={city.slug}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.03 }}
                whileHover={{ y: -4 }}
              >
                <Link
                  to={`/${city.slug}`}
                  className="block bg-[#0A3D91] hover:bg-[#FFC400] text-white hover:text-[#0A3D91] rounded-xl px-5 py-4 text-center font-bold text-sm tracking-wider uppercase transition-all duration-200 shadow hover:shadow-lg"
                >
                  {city.city}
                  {city.count > 1 && (
                    <span className="block text-xs font-normal mt-1 opacity-70">
                      {city.count} lojas
                    </span>
                  )}
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 text-gray-400"
          >
            <MapPin className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p className="text-lg">Nenhuma cidade encontrada para "{search}"</p>
            <button
              onClick={() => setSearch('')}
              className="mt-4 text-[#0A3D91] font-semibold hover:text-[#FFC400] transition-colors text-sm"
            >
              Limpar busca
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
