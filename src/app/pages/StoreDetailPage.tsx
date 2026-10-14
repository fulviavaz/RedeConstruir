import { useParams, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import {
  MapPin,
  Phone,
  ArrowLeft,
  ExternalLink,
  MessageCircle,
} from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { Button } from '../components/Button';
import { getStoreByStoreSlug } from '../data/stores';

export function StoreDetailPage() {
  const { cidade, loja } = useParams<{ cidade: string; loja: string }>();
  const navigate = useNavigate();
  const store = cidade && loja ? getStoreByStoreSlug(cidade, loja) : undefined;

  if (!store) {
    return (
      <div className="min-h-screen bg-white pt-24 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-[#0A3D91] mb-4">Loja não encontrada</h2>
          <Button onClick={() => navigate('/')}>Voltar para Lojas</Button>
        </div>
      </div>
    );
  }

  const handleWhatsApp = () => {
    if (store.whatsapp) window.open(`https://wa.me/${store.whatsapp}`, '_blank');
  };

  const handleDirections = () => {
    const address = encodeURIComponent(store.address);
    window.open(`https://www.google.com/maps/search/?api=1&query=${address}`, '_blank');
  };

  const backPath = `/${cidade}`;

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Nossas Lojas', href: '/' },
    { label: store.city, href: backPath },
    { label: store.neighborhood ?? store.city }
  ];

  return (
    <div className="min-h-screen bg-white pt-24">
      {/* Header */}
      <section className="py-12 px-8 bg-gradient-to-br from-white to-[#F0F5FF]">
        <div className="max-w-[1200px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Breadcrumb items={breadcrumbItems} />

            <button
              onClick={() => navigate(backPath)}
              className="flex items-center gap-2 text-[#0A3D91] hover:text-[#FFC400] transition-colors mb-6 font-semibold mt-2"
            >
              <ArrowLeft className="w-5 h-5" />
              Voltar para {store.city}
            </button>

            <h1 className="text-[#0A3D91]">{store.city}</h1>
            {store.neighborhood && (
              <p className="text-xl text-gray-500 font-medium mt-1">{store.neighborhood}</p>
            )}
            <div className="w-20 h-1 bg-[#FFC400] mt-3" />
          </motion.div>
        </div>
      </section>

      {/* Contact card */}
      <section className="py-12 px-8 bg-[#F8FAFC]">
        <div className="max-w-[900px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
          >
            {/* Contact icons row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-gray-100 py-8 px-4">
              <div className="flex flex-col items-center text-center gap-2 px-4 pb-6 sm:pb-0">
                <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-red-500" />
                </div>
                <p className="font-semibold text-gray-900 text-sm">Endereço</p>
                <p className="text-gray-600 text-sm leading-snug">{store.address}</p>
                <button
                  onClick={handleDirections}
                  className="mt-1 text-xs text-[#0A3D91] hover:text-[#FFC400] underline transition-colors"
                >
                  Ver no mapa
                </button>
              </div>

              <div className="flex flex-col items-center text-center gap-2 px-4 py-6 sm:py-0">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-green-500" />
                </div>
                <p className="font-semibold text-gray-900 text-sm">WhatsApp</p>
                {store.whatsapp ? (
                  <div className="flex flex-col items-center gap-1">
                    {[store.whatsapp, ...(store.whatsappExtra ?? [])].map((num) => (
                      <button
                        key={num}
                        onClick={() => window.open(`https://wa.me/${num}`, '_blank')}
                        className="text-gray-600 text-sm hover:text-green-600 transition-colors"
                      >
                        {num.replace('55', '').replace(/(\d{2})(\d{4,5})(\d{4})/, '($1) $2-$3')}
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-400 text-sm">—</p>
                )}
              </div>

              <div className="flex flex-col items-center text-center gap-2 px-4 pt-6 sm:pt-0">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-blue-500" />
                </div>
                <p className="font-semibold text-gray-900 text-sm">Telefone Fixo</p>
                {store.phone ? (
                  <a
                    href={`tel:${store.phone}`}
                    className="text-gray-600 text-sm hover:text-[#0A3D91] transition-colors"
                  >
                    {store.phone}
                  </a>
                ) : (
                  <p className="text-gray-400 text-sm">—</p>
                )}
              </div>
            </div>

            {/* City / neighborhood banner */}
            <div className="bg-[#0A3D91] text-white text-center py-3 font-bold text-lg tracking-wide">
              {store.neighborhood ?? store.city} – SP
            </div>

            {/* Map placeholder */}
            <div className="relative h-52 bg-gradient-to-br from-[#0A3D91]/10 to-[#FFC400]/10 flex items-center justify-center">
              <button
                onClick={handleDirections}
                className="flex items-center gap-2 px-5 py-2.5 bg-white rounded-lg shadow hover:shadow-md transition-all text-[#0A3D91] font-semibold text-sm"
              >
                <ExternalLink className="w-4 h-4" />
                Abrir no Google Maps
              </button>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full pointer-events-none">
                <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
                  <MapPin className="w-10 h-10 text-red-500 drop-shadow-lg" fill="#ef4444" />
                </motion.div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-3 p-5">
              {store.whatsapp && (
                <button
                  onClick={handleWhatsApp}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-lg bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold transition-colors duration-200"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp
                </button>
              )}
              <button
                onClick={handleDirections}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-lg bg-[#0A3D91] hover:bg-[#0B4BA8] text-white font-semibold transition-colors duration-200"
              >
                <ExternalLink className="w-5 h-5" />
                Traçar Rota
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-8 bg-gradient-to-br from-[#0A3D91] to-[#0B4BA8] text-white">
        <div className="max-w-[1200px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-4">Quer fazer parte da Rede?</h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Associe sua loja e cresça junto com a Rede Construir.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={() => navigate('/#associado')}>Seja um Associado</Button>
              <button
                onClick={() => navigate('/')}
                className="px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-[#0A3D91] rounded-lg font-semibold transition-all duration-200"
              >
                Ver Outras Lojas
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
