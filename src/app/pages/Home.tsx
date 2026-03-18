import { motion, useScroll, useTransform } from 'motion/react';
import Slider from 'react-slick';
import { 
  ShoppingCart, 
  Megaphone, 
  GraduationCap, 
  Smartphone, 
  TrendingUp, 
  MapPin,
  ChevronRight,
  Handshake,
  BarChart3,
  Building2,
  MapPinned,
  Sparkles,
  Users,
  Target,
  Award,
  Store,
  Play
} from 'lucide-react';
import { Button } from '../components/Button';
import { BenefitCard } from '../components/BenefitCard';
import { TestimonialCard } from '../components/TestimonialCard';
import { TimelineStep } from '../components/TimelineStep';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { StatCard } from '../components/StatCard';
import adrianoImg from 'figma:asset/65dd40f404481688af00952aac58d3ac3eec3c8f.png';
import mayraImg from 'figma:asset/9d373864f8d90ac97e579f4ecac70c6cd6013bc6.png';
import eduardoImg from 'figma:asset/09504f1b4cdba2eb5d49901d832642619ff30ea1.png';
import luizImg from 'figma:asset/cea1c63ddaf43cef4903f0cc5a5d54ae75ba3443.png';

export function Home() {
  const { scrollYProgress } = useScroll();

  const benefits = [
    {
      icon: ShoppingCart,
      title: "Central de Compras",
      description: "Acesso a condições especiais de compra com fornecedores parceiros, otimizando seu poder de negociação."
    },
    {
      icon: Megaphone,
      title: "Marketing Cooperado",
      description: "Campanhas de marketing compartilhadas que ampliam sua visibilidade com investimento reduzido."
    },
    {
      icon: GraduationCap,
      title: "Capacitação Contínua",
      description: "Treinamentos e workshops para você e sua equipe, mantendo-se atualizado no mercado."
    },
    {
      icon: Smartphone,
      title: "Tecnologia Integrada",
      description: "Acesso a sistemas de gestão modernos e ferramentas digitais para otimizar suas operações."
    },
    {
      icon: TrendingUp,
      title: "Poder de Negociação",
      description: "Force a união para negociar melhores condições com fornecedores e aumentar sua margem."
    },
    {
      icon: MapPin,
      title: "Expansão Estratégica",
      description: "Suporte para crescimento do seu negócio com análises de mercado e consultoria especializada."
    }
  ];

  const testimonials = [
    {
      image: adrianoImg,
      name: "Adriano",
      city: "Sertãozinho, SP",
      testimonial: "Estou na Rede aproximadamente 2 anos. Durante esse tempo o que me ajudou muito foi as condições de pagamento e negociações com a maquininha, várias técnicas de vendas que foram passadas."
    },
    {
      image: mayraImg,
      name: "Mayra Sousa",
      city: "Loja 44 - Guararema, SP",
      testimonial: "Estamos na Rede Construir a Um ano e meio e nossa Loja tem Crescido Muito"
    },
    {
      image: eduardoImg,
      name: "Eduardo Martins",
      city: "Loja 95 - Sta Efigênia - SP - Capital",
      testimonial: "Nestes 20 anos que estamos tivemos um Crescimento muito Grande"
    },
    {
      image: luizImg,
      name: "Luiz G. Turci",
      city: "Loja 68 - Jacareí, SP",
      testimonial: "Pra mim o Maior Benefício de estar em uma Rede é a troca de Informação entre os Lojistas é Receber e Compartilhar Experiências"
    }
  ];

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    arrows: false
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Premium Hero Section with Banner */}
      <section className="relative pt-28 pb-12 overflow-hidden bg-gradient-to-br from-[#0A3D91] via-[#0B4BA8] to-[#0A3D91]">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute top-0 right-0 w-96 h-96 bg-[#FFC400]/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              rotate: [0, -90, 0],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#FFC400]/5 rounded-full blur-3xl"
          />
          
          {/* Floating Particles */}
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-[#FFC400]/30 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <div className="max-w-[1440px] mx-auto px-8 relative z-10">
          {/* Hero Content */}
          <div className="text-center text-white max-w-4xl mx-auto mb-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                className="inline-block mb-8"
              >
                <div className="bg-[#FFC400]/20 backdrop-blur-sm border border-[#FFC400]/30 rounded-full px-6 py-2 inline-flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#FFC400]" />
                  <span className="text-[#FFC400] font-semibold">Líder Nacional em Materiais de Construção</span>
                </div>
              </motion.div>
              
              <h1 className="mb-6 text-white drop-shadow-lg">
                Fortaleça Seu Negócio com a Rede Construir
              </h1>
              
              <p className="text-xl text-white/90 mb-10 leading-relaxed">
                Faça parte da maior rede de lojas associadas de materiais de construção do Brasil. 
                <br className="hidden md:block" />
                Conquiste mais poder de compra, tecnologia de ponta e crescimento sustentável.
              </p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button onClick={() => scrollToSection('#associado')} className="shadow-lg shadow-[#FFC400]/30">
                    Seja um Associado
                    <ChevronRight className="w-5 h-5" />
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button variant="secondary" onClick={() => scrollToSection('#beneficios')}>
                    Conheça os Benefícios
                  </Button>
                </motion.div>
              </motion.div>

              {/* Stats Bar */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-6"
              >
                {[
                  { value: 250, suffix: '+', label: 'Lojas Associadas', icon: Building2 },
                  { value: 26, suffix: '', label: 'Estados', icon: MapPinned },
                  { value: 150, suffix: '+', label: 'Cidades', icon: Target },
                  { value: 15, suffix: ' Anos', label: 'de Mercado', icon: Award }
                ].map((stat, index) => (
                  <StatCard
                    key={index}
                    value={stat.value}
                    suffix={stat.suffix}
                    label={stat.label}
                    icon={stat.icon}
                    index={index}
                  />
                ))}
              </motion.div>
            </motion.div>
          </div>

          {/* Promotional Banner - Removed */}
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-24 px-8 bg-gradient-to-br from-white to-[#F8FAFC] relative overflow-hidden">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#0A3D91]/5 rounded-full blur-3xl -translate-y-1/2" />
        
        <div className="max-w-[1200px] mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="inline-flex items-center gap-2 bg-[#0A3D91]/10 text-[#0A3D91] px-6 py-2 rounded-full mb-6 font-semibold"
              >
                <Building2 className="w-5 h-5" />
                Sobre Nós
              </motion.div>
              
              <h2 className="text-[#0A3D91] mb-6">Quem Somos</h2>
              
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                A Rede Construir é a maior rede de lojas associadas de materiais de construção do Brasil, 
                presente em 26 estados e mais de 150 cidades.
              </p>
              
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Desde 2011, conectamos lojistas independentes com as melhores condições do mercado, 
                oferecendo poder de negociação, tecnologia avançada e suporte especializado para 
                impulsionar o crescimento sustentável dos nossos associados.
              </p>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button onClick={() => scrollToSection('#beneficios')}>
                  Conheça os Benefícios
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-2 gap-6"
            >
              {[
                { icon: Store, value: "250+", label: "Lojas Associadas" },
                { icon: MapPinned, value: "26", label: "Estados" },
                { icon: Users, value: "150+", label: "Cidades" },
                { icon: Award, value: "15 Anos", label: "de Experiência" }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -8, scale: 1.05 }}
                  className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:border-[#FFC400] transition-all duration-300"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-[#0A3D91] to-[#0B4BA8] rounded-xl flex items-center justify-center mb-4">
                    <item.icon className="w-7 h-7 text-[#FFC400]" />
                  </div>
                  <div className="text-2xl font-bold text-[#0A3D91] mb-1">{item.value}</div>
                  <div className="text-gray-600 text-sm">{item.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="beneficios" className="py-24 px-8 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#FFC400]/5 rounded-full blur-3xl" />
        
        <div className="max-w-[1440px] mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="inline-flex items-center gap-2 bg-[#FFC400]/10 text-[#0A3D91] px-6 py-2 rounded-full mb-6 font-semibold"
            >
              <Sparkles className="w-5 h-5" />
              Vantagens Exclusivas
            </motion.div>
            <h2 className="text-[#0A3D91] mb-4">Por Que Se Associar?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Descubra as vantagens que fazem a diferença no crescimento do seu negócio
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <BenefitCard
                key={index}
                icon={benefit.icon}
                title={benefit.title}
                description={benefit.description}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="como-funciona" className="py-24 px-8 bg-gradient-to-br from-[#F8FAFC] to-white relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#0A3D91]/5 rounded-full blur-3xl" />
        
        <div className="max-w-[1440px] mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="inline-flex items-center gap-2 bg-[#0A3D91]/10 text-[#0A3D91] px-6 py-2 rounded-full mb-6 font-semibold"
            >
              <Target className="w-5 h-5" />
              Processo Simples
            </motion.div>
            <h2 className="text-[#0A3D91] mb-4">Como Funciona</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Em apenas 4 passos você faz parte da maior rede do Brasil
            </p>
          </motion.div>

          {/* Desktop Timeline */}
          <div className="hidden md:flex gap-4 items-start relative">
            <div className="absolute top-10 left-0 right-0 h-1 bg-gray-200">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: 'easeInOut' }}
                className="h-full bg-[#FFC400]"
              />
            </div>

            <TimelineStep
              number={1}
              title="Cadastro Inicial"
              description="Preencha o formulário online com seus dados e informações da loja."
              index={0}
            />
            <TimelineStep
              number={2}
              title="Análise de Perfil"
              description="Nossa equipe avalia seu perfil e potencial de parceria em até 48h."
              index={1}
            />
            <TimelineStep
              number={3}
              title="Integração"
              description="Receba treinamento completo e acesso a todas as ferramentas e sistemas."
              index={2}
            />
            <TimelineStep
              number={4}
              title="Crescimento"
              description="Comece a aproveitar todos os benefícios e escale seu negócio conosco."
              index={3}
            />
          </div>

          {/* Mobile Timeline */}
          <div className="md:hidden flex flex-col gap-12">
            <TimelineStep
              number={1}
              title="Cadastro Inicial"
              description="Preencha o formulário online com seus dados e informações da loja."
              index={0}
            />
            <TimelineStep
              number={2}
              title="Análise de Perfil"
              description="Nossa equipe avalia seu perfil e potencial de parceria em até 48h."
              index={1}
            />
            <TimelineStep
              number={3}
              title="Integração"
              description="Receba treinamento completo e acesso a todas as ferramentas e sistemas."
              index={2}
            />
            <TimelineStep
              number={4}
              title="Crescimento"
              description="Comece a aproveitar todos os benefícios e escale seu negócio conosco."
              index={3}
            />
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section id="presenca" className="py-24 px-8 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#FFC400]/5 rounded-full blur-3xl" />
        
        <div className="max-w-[1440px] mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="inline-flex items-center gap-2 bg-[#0A3D91]/10 text-[#0A3D91] px-6 py-2 rounded-full mb-6 font-semibold"
            >
              <MapPinned className="w-5 h-5" />
              Presença Nacional
            </motion.div>
            <h2 className="text-[#0A3D91] mb-4">Estamos em Todo o Brasil</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Mais de 250 lojas associadas em 26 estados e 150 cidades
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-[#F0F5FF] to-white rounded-3xl p-12 border border-[#0A3D91]/10 shadow-xl text-center"
          >
            <MapPinned className="w-24 h-24 text-[#FFC400] mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-[#0A3D91] mb-4">
              Rede Nacional de Associados
            </h3>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-8">
              Nossa presença abrange todo o território brasileiro, levando força e união para 
              lojistas de norte a sul do país. Junte-se a centenas de empresários que já transformaram 
              seus negócios com a Rede Construir.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {[
                { region: "Sul", stores: "68+" },
                { region: "Sudeste", stores: "102+" },
                { region: "Centro-Oeste", stores: "42+" },
                { region: "Norte/Nordeste", stores: "38+" }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5, scale: 1.05 }}
                  className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#FFC400]"
                >
                  <div className="text-3xl font-bold text-[#0A3D91] mb-2">{item.stores}</div>
                  <div className="text-gray-600">{item.region}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Nossa História Timeline Section */}
      <section className="py-24 px-8 bg-gradient-to-br from-[#0A3D91] via-[#0B4BA8] to-[#0A3D91] relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute top-0 right-0 w-96 h-96 bg-[#FFC400]/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              rotate: [0, -90, 0],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#FFC400]/5 rounded-full blur-3xl"
          />
        </div>

        <div className="max-w-[1440px] mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="inline-flex items-center gap-2 bg-[#FFC400]/20 backdrop-blur-sm border border-[#FFC400]/30 text-[#FFC400] px-6 py-2 rounded-full mb-6 font-semibold"
            >
              <Award className="w-5 h-5" />
              Linha do Tempo
            </motion.div>
            <h2 className="text-white mb-4">Nossa História</h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Uma trajetória de crescimento e inovação no mercado de materiais de construção
            </p>
          </motion.div>

          {/* Desktop Timeline - Horizontal */}
          <div className="hidden md:block relative">
            {/* Timeline Line */}
            <div className="absolute top-[120px] left-0 right-0 h-1 bg-white/20">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className="h-full bg-[#FFC400]"
              />
            </div>

            <div className="grid grid-cols-4 gap-8 relative">
              {[
                {
                  year: "1997",
                  description: "Surge a primeira rede de materiais de construção: Rede Construir SP",
                  isYellow: false
                },
                {
                  year: "2004",
                  description: "Rede Construir se torna uma empresa de grande porte e de abrangência nacional.",
                  isYellow: true
                },
                {
                  year: "2008",
                  description: "É inaugurado o primeiro Centro de Distribuição em São Paulo.",
                  isYellow: false
                },
                {
                  year: "2018",
                  description: "Primeira Rede a utilizar o sistema E-Diretor e, assim, fidelizando com fornecedores.",
                  isYellow: true
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.5 }}
                  className="relative"
                >
                  {/* Year Circle */}
                  <div className="flex justify-center mb-6">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className={`w-24 h-24 rounded-full flex items-center justify-center font-bold text-xl shadow-xl z-10 ${
                        item.isYellow 
                          ? 'bg-[#FFC400] text-[#0A3D91]' 
                          : 'bg-white text-[#0A3D91]'
                      }`}
                    >
                      {item.year}
                    </motion.div>
                  </div>

                  {/* Content Card */}
                  <motion.div
                    whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(255, 196, 0, 0.3)" }}
                    className={`rounded-2xl p-6 shadow-lg transition-all duration-300 border-2 min-h-[180px] flex items-center ${
                      item.isYellow
                        ? 'bg-[#FFC400] border-[#FFC400] text-[#0A3D91]'
                        : 'bg-white/10 backdrop-blur-sm border-white/20 text-white hover:border-[#FFC400] hover:bg-white/15'
                    }`}
                  >
                    <p className={`text-center leading-relaxed ${
                      item.isYellow ? 'font-semibold' : ''
                    }`}>
                      {item.description}
                    </p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Mobile Timeline - Vertical */}
          <div className="md:hidden space-y-8">
            {[
              {
                year: "1997",
                description: "Surge a primeira rede de materiais de construção: Rede Construir SP",
                isYellow: false
              },
              {
                year: "2004",
                description: "Rede Construir se torna uma empresa de grande porte e de abrangência nacional.",
                isYellow: true
              },
              {
                year: "2008",
                description: "É inaugurado o primeiro Centro de Distribuição em São Paulo.",
                isYellow: false
              },
              {
                year: "2018",
                description: "Primeira Rede a utilizar o sistema E-Diretor e, assim, fidelizando com fornecedores.",
                isYellow: true
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.4 }}
                className="flex gap-4 items-start"
              >
                {/* Year Badge */}
                <div className={`flex-shrink-0 w-20 h-20 rounded-full flex items-center justify-center font-bold text-lg shadow-xl ${ 
                  item.isYellow 
                    ? 'bg-[#FFC400] text-[#0A3D91]' 
                    : 'bg-white text-[#0A3D91]'
                }`}>
                  {item.year}
                </div>

                {/* Content Card */}
                <div className={`flex-1 rounded-xl p-5 shadow-lg border-2 ${
                  item.isYellow
                    ? 'bg-[#FFC400] border-[#FFC400] text-[#0A3D91] font-semibold'
                    : 'bg-white/10 backdrop-blur-sm border-white/20 text-white'
                }`}>
                  <p className="leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-8 bg-gradient-to-br from-[#F8FAFC] to-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FFC400]/5 rounded-full blur-3xl" />
        
        <div className="max-w-[1440px] mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="inline-flex items-center gap-2 bg-[#FFC400]/10 text-[#0A3D91] px-6 py-2 rounded-full mb-6 font-semibold"
            >
              <Users className="w-5 h-5" />
              Depoimentos
            </motion.div>
            <h2 className="text-[#0A3D91] mb-4">O Que Nossos Associados Dizem</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Histórias reais de sucesso de quem já faz parte da rede
            </p>
          </motion.div>

          <div className="testimonial-slider">
            <Slider {...sliderSettings}>
              {testimonials.map((testimonial, index) => (
                <TestimonialCard key={index} {...testimonial} />
              ))}
            </Slider>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section id="video" className="py-24 px-8 bg-white relative overflow-hidden">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-[#0A3D91]/5 rounded-full blur-3xl -translate-y-1/2" />
        
        <div className="max-w-[1200px] mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="inline-flex items-center gap-2 bg-[#0A3D91]/10 text-[#0A3D91] px-6 py-2 rounded-full mb-6 font-semibold"
            >
              <Play className="w-5 h-5" />
              Conheça Nossa Rede
            </motion.div>
            <h2 className="text-[#0A3D91] mb-4">Veja Como Funciona na Prática</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Descubra como a Rede Construir está transformando negócios em todo o Brasil
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-[#0A3D91]/10 hover:border-[#FFC400]/50 transition-all duration-300"
          >
            {/* Video Container with 16:9 Aspect Ratio */}
            <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src="https://www.youtube.com/embed/c1R_VscMKe4"
                title="Rede Construir - Vídeo Institucional"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Decorative Glow Effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[#0A3D91]/20 via-[#FFC400]/20 to-[#0A3D91]/20 rounded-3xl blur-xl -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.div>

          {/* Call to Action Below Video */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-center mt-12"
          >
            <p className="text-gray-600 text-lg mb-6">
              Pronto para fazer parte dessa história de sucesso?
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button onClick={() => scrollToSection('#associado')} className="shadow-lg shadow-[#0A3D91]/20">
                Quero Ser um Associado
                <ChevronRight className="w-5 h-5" />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section id="associado" className="py-24 px-8 bg-gradient-to-br from-[#0A3D91] via-[#0B4BA8] to-[#0A3D91] text-white relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.5, 1],
              rotate: [0, 180, 0],
            }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute top-0 right-0 w-96 h-96 bg-[#FFC400]/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.5, 1, 1.5],
              rotate: [0, -180, 0],
            }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#FFC400]/5 rounded-full blur-3xl"
          />
        </div>

        <div className="max-w-[1440px] mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-block mb-6"
            >
              <Handshake className="w-20 h-20 text-[#FFC400] mx-auto" />
            </motion.div>
            
            <h2 className="mb-6">
              Pronto Para Transformar Seu Negócio?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
              Junte-se a mais de 250 lojistas que já escolheram crescer com a Rede Construir. 
              <br className="hidden md:block" />
              Preencha o formulário e nossa equipe entrará em contato em até 48 horas.
            </p>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block"
            >
              <Button className="text-lg px-12 py-6 shadow-[0_0_40px_rgba(255,196,0,0.4)] hover:shadow-[0_0_60px_rgba(255,196,0,0.6)]">
                Quero Ser um Associado
                <ChevronRight className="w-6 h-6" />
              </Button>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-12 flex flex-wrap justify-center gap-8 text-white/70"
            >
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-[#FFC400]" />
                <span>15 anos de mercado</span>
              </div>
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-[#FFC400]" />
                <span>+250 lojas associadas</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-[#FFC400]" />
                <span>Atendimento personalizado</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-24 px-8 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="inline-flex items-center gap-2 bg-[#0A3D91]/10 text-[#0A3D91] px-6 py-2 rounded-full mb-6 font-semibold"
            >
              <Handshake className="w-5 h-5" />
              Fale Conosco
            </motion.div>
            <h2 className="text-[#0A3D91] mb-4">Entre em Contato</h2>
            <p className="text-xl text-gray-600">
              Estamos prontos para responder suas dúvidas e ajudá-lo a crescer
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: MapPinned,
                title: "Endereço",
                content: "Av. Utinga, 23, Santo André, SP, Brazil"
              },
              {
                icon: Smartphone,
                title: "Telefone",
                content: "(11) 9340-66175"
              },
              {
                icon: Megaphone,
                title: "E-mail",
                content: "redeconstruirsp@gmail.com"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.05 }}
                className="bg-gradient-to-br from-[#F0F5FF] to-white rounded-2xl p-8 text-center border border-[#0A3D91]/10 hover:border-[#FFC400] shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#0A3D91] to-[#0B4BA8] rounded-xl flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-8 h-8 text-[#FFC400]" />
                </div>
                <h3 className="text-xl font-bold text-[#0A3D91] mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.content}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}