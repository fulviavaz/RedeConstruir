import { useState } from 'react';
import { motion } from 'motion/react';
import { Filter } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { SearchBar } from '../components/SearchBar';
import { CityCard } from '../components/CityCard';
import { getCitiesWithStoreCount, regions } from '../data/stores';

export function StoresListPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('all');
  
  const cities = getCitiesWithStoreCount();
  
  const filteredCities = cities.filter(city => {
    const matchesSearch = city.city.toLowerCase().includes(searchTerm.toLowerCase());
    // Para este exemplo, não vamos filtrar por região, mas o componente está pronto
    return matchesSearch;
  });

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Nossas Lojas', href: '/lojas/sao-paulo' },
    { label: 'São Paulo' }
  ];

  return (
    <div className="min-h-screen bg-white pt-24">
      {/* Hero Section */}
      <section className="py-16 px-8 bg-gradient-to-br from-white to-[#F0F5FF] relative overflow-hidden">
        {/* Geometric Background Detail */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#0A3D91]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#FFC400]/10 rounded-full blur-3xl"></div>
        
        <div className="max-w-[1440px] mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Breadcrumb items={breadcrumbItems} />
            
            <h1 className="text-[#0A3D91] mb-4">
              Lojas Associadas – Estado de São Paulo
            </h1>
            
            <div className="w-24 h-1 bg-[#FFC400] mb-6"></div>
            
            <p className="text-xl text-gray-600 max-w-3xl leading-relaxed">
              Conheça as lojas parceiras da Rede Construir no estado de São Paulo. 
              Encontre a unidade mais próxima de você e descubra todos os benefícios de fazer negócios conosco.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-12 px-8 bg-white border-b border-gray-100">
        <div className="max-w-[1440px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col md:flex-row gap-4"
          >
            <div className="flex-1">
              <SearchBar
                value={searchTerm}
                onChange={setSearchTerm}
                placeholder="Buscar por cidade..."
              />
            </div>
            
            <div className="md:w-64">
              <div className="relative">
                <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-white border-2 border-gray-200 rounded-lg focus:outline-none focus:border-[#0A3D91] transition-colors appearance-none cursor-pointer"
                >
                  {regions.map((region) => (
                    <option key={region.value} value={region.value}>
                      {region.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Cities Grid Section */}
      <section className="py-16 px-8 bg-[#F8FAFC]">
        <div className="max-w-[1440px] mx-auto">
          {filteredCities.length > 0 ? (
            <>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-gray-600 mb-8"
              >
                Exibindo {filteredCities.length} {filteredCities.length === 1 ? 'cidade' : 'cidades'}
              </motion.p>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCities.map((city, index) => (
                  <CityCard
                    key={city.slug}
                    city={city.city}
                    slug={city.slug}
                    storeCount={city.count}
                    index={index}
                  />
                ))}
              </div>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Filter className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-[#0A3D91] mb-3">Nenhuma loja encontrada</h3>
              <p className="text-gray-600 mb-6">
                Não encontramos lojas com os filtros selecionados. Tente ajustar sua busca.
              </p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedRegion('all');
                }}
                className="text-[#0A3D91] hover:text-[#FFC400] font-semibold transition-colors"
              >
                Limpar filtros
              </button>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
