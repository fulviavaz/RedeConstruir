import { useParams, useNavigate, Navigate, Link } from 'react-router';
import { motion } from 'motion/react';
import { ArrowLeft, MapPin } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { getStoresBySlug, isMultiStore } from '../data/stores';

export function CityHubPage() {
  const { cidade } = useParams<{ cidade: string }>();
  const navigate = useNavigate();
  const cityStores = cidade ? getStoresBySlug(cidade) : [];

  if (cityStores.length === 0) {
    return (
      <div className="min-h-screen bg-white pt-24 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-[#0A3D91] mb-4">Cidade não encontrada</h2>
          <button
            onClick={() => navigate('/')}
            className="text-[#0A3D91] font-semibold hover:text-[#FFC400] transition-colors"
          >
            ← Voltar para Lojas
          </button>
        </div>
      </div>
    );
  }

  // Cidade com loja única → redireciona direto para a página da loja
  if (!isMultiStore(cidade!)) {
    return <Navigate to={`/${cidade}/${cityStores[0].storeSlug}`} replace />;
  }

  const cityName = cityStores[0].city;

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Nossas Lojas', href: '/' },
    { label: cityName }
  ];

  return (
    <div className="min-h-screen bg-white pt-24">
      {/* Header */}
      <section className="py-14 px-8 bg-gradient-to-br from-[#0A3D91] via-[#0B4BA8] to-[#0A3D91] relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FFC400]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#FFC400]/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-[1200px] mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Breadcrumb items={breadcrumbItems} light />

            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 text-white/70 hover:text-[#FFC400] transition-colors mb-6 font-medium mt-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar para Lojas
            </button>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-[#FFC400] rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin className="w-7 h-7 text-[#0A3D91]" />
              </div>
              <div>
                <h1 className="text-white text-3xl md:text-4xl font-bold">{cityName}</h1>
                <p className="text-white/70 mt-1">
                  {cityStores.length} lojas associadas — escolha a unidade mais próxima
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Store buttons grid */}
      <section className="py-16 px-8 bg-[#F8FAFC]">
        <div className="max-w-[900px] mx-auto">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 text-sm uppercase tracking-widest font-semibold mb-8 text-center"
          >
            Selecione uma unidade
          </motion.p>

          <div className="grid sm:grid-cols-2 gap-4">
            {cityStores.map((store, index) => (
              <motion.div
                key={store.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.07 }}
                whileHover={{ y: -4 }}
              >
                <Link
                  to={`/${cidade}/${store.storeSlug}`}
                  className="block bg-[#0A3D91] hover:bg-[#FFC400] text-white hover:text-[#0A3D91] rounded-xl px-8 py-5 text-center font-bold text-lg tracking-wide transition-all duration-200 shadow-md hover:shadow-xl group"
                >
                  <span className="block">{store.label}</span>
                  {store.neighborhood && store.neighborhood !== store.label && (
                    <span className="block text-sm font-normal mt-1 opacity-70 group-hover:opacity-80">
                      {store.neighborhood}
                    </span>
                  )}
                  {store.address && !store.address.includes('(') && (
                    <span className="block text-sm font-normal mt-1 opacity-60 group-hover:opacity-70 truncate">
                      {store.address.split(',').slice(0, 2).join(',')}
                    </span>
                  )}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
