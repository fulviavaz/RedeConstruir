import { useParams, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { 
  MapPin, 
  Phone, 
  Clock, 
  Package, 
  Award, 
  ArrowLeft,
  ExternalLink,
  MessageCircle,
  Facebook,
  Instagram
} from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { Button } from '../components/Button';
import { StoreInfoCard } from '../components/StoreInfoCard';
import { getStoreBySlug } from '../data/stores';

export function StoreDetailPage() {
  const { cidade } = useParams<{ cidade: string }>();
  const navigate = useNavigate();
  const store = cidade ? getStoreBySlug(cidade) : undefined;

  if (!store) {
    return (
      <div className="min-h-screen bg-white pt-24 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-[#0A3D91] mb-4">Loja não encontrada</h2>
          <Button onClick={() => navigate('/lojas/sao-paulo')}>
            Voltar para Lojas
          </Button>
        </div>
      </div>
    );
  }

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Nossas Lojas', href: '/lojas/sao-paulo' },
    { label: 'São Paulo', href: '/lojas/sao-paulo' },
    { label: store.city }
  ];

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${store.whatsapp}`, '_blank');
  };

  const handleDirections = () => {
    const address = encodeURIComponent(store.address);
    window.open(`https://www.google.com/maps/search/?api=1&query=${address}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white pt-24">
      {/* Header Section */}
      <section className="py-12 px-8 bg-gradient-to-br from-white to-[#F0F5FF]">
        <div className="max-w-[1440px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Breadcrumb items={breadcrumbItems} />
            
            <button
              onClick={() => navigate('/lojas/sao-paulo')}
              className="flex items-center gap-2 text-[#0A3D91] hover:text-[#FFC400] transition-colors mb-6 font-semibold"
            >
              <ArrowLeft className="w-5 h-5" />
              Voltar para Lojas
            </button>
          </motion.div>
        </div>
      </section>

      {/* Store Details Section */}
      <section className="py-12 px-8 bg-white">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left Column - Store Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <h1 className="text-[#0A3D91] mb-6">{store.name}</h1>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <MapPin className="w-6 h-6 text-[#FFC400] flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">Endereço</p>
                    <p className="text-gray-600">{store.address}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Phone className="w-6 h-6 text-[#FFC400] flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">Telefone</p>
                    <a href={`tel:${store.phone}`} className="text-[#0A3D91] hover:text-[#FFC400] transition-colors">
                      {store.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button onClick={handleWhatsApp}>
                  <MessageCircle className="w-5 h-5" />
                  Falar no WhatsApp
                </Button>
                <Button variant="secondary" onClick={handleDirections}>
                  <ExternalLink className="w-5 h-5" />
                  Traçar Rota
                </Button>
              </div>
            </motion.div>

            {/* Right Column - Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <div className="relative h-[400px] bg-gray-100 rounded-xl overflow-hidden shadow-lg">
                {/* Map Placeholder */}
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#0A3D91]/10 to-[#FFC400]/10">
                  <div className="text-center">
                    <MapPin className="w-16 h-16 text-[#FFC400] mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">Mapa da Localização</p>
                    <button
                      onClick={handleDirections}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-lg shadow-md hover:shadow-lg transition-all text-[#0A3D91] font-semibold"
                    >
                      <ExternalLink className="w-5 h-5" />
                      Abrir no Google Maps
                    </button>
                  </div>
                </div>
                
                {/* Yellow location indicator */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full">
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="relative"
                  >
                    <MapPin className="w-12 h-12 text-[#FFC400] drop-shadow-lg" fill="#FFC400" />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Additional Info Section */}
      <section className="py-16 px-8 bg-[#F8FAFC]">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Hours */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <StoreInfoCard icon={Clock} title="Horário de Funcionamento">
                <p>{store.hours}</p>
              </StoreInfoCard>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <StoreInfoCard icon={Package} title="Serviços Oferecidos">
                <ul className="space-y-2">
                  {store.services.map((service, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-[#FFC400] rounded-full"></div>
                      {service}
                    </li>
                  ))}
                </ul>
              </StoreInfoCard>
            </motion.div>

            {/* Specialties */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <StoreInfoCard icon={Award} title="Especialidades">
                <div className="flex flex-wrap gap-2">
                  {store.specialties.map((specialty, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 bg-[#0A3D91]/10 text-[#0A3D91] rounded-full text-sm font-medium"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </StoreInfoCard>
            </motion.div>

            {/* Social Media */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <StoreInfoCard icon={MessageCircle} title="Redes Sociais">
                <div className="flex gap-4">
                  {store.social.facebook && (
                    <a
                      href={store.social.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-[#0A3D91] text-white rounded-lg hover:bg-[#FFC400] hover:text-[#0A3D91] transition-colors"
                    >
                      <Facebook className="w-5 h-5" />
                      Facebook
                    </a>
                  )}
                  {store.social.instagram && (
                    <a
                      href={store.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-[#0A3D91] text-white rounded-lg hover:bg-[#FFC400] hover:text-[#0A3D91] transition-colors"
                    >
                      <Instagram className="w-5 h-5" />
                      Instagram
                    </a>
                  )}
                </div>
              </StoreInfoCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-8 bg-gradient-to-br from-[#0A3D91] to-[#0B4BA8] text-white">
        <div className="max-w-[1440px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-4">Gostou do que viu?</h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Entre em contato com a {store.name} e descubra como podemos ajudar seu projeto.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={handleWhatsApp}>
                <MessageCircle className="w-5 h-5" />
                Falar no WhatsApp
              </Button>
              <button
                onClick={() => navigate('/lojas/sao-paulo')}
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
