import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router';
import { Button } from './Button';
import logo from 'figma:asset/7930bdc3b0148d6ab811d7b2d0855f5c705ea70d.png';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const navigate = useNavigate();
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  
  const headerBackground = useTransform(
    scrollYProgress,
    [0, 0.05],
    isHomePage 
      ? ['rgba(10, 61, 145, 0)', 'rgba(10, 61, 145, 0.98)']
      : ['rgba(10, 61, 145, 0.98)', 'rgba(10, 61, 145, 0.98)']
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Sobre', href: '/#sobre' },
    { label: 'Benefícios', href: '/#beneficios' },
    { label: 'Como Funciona', href: '/#como-funciona' },
    { label: 'Lojas', href: '/lojas/sao-paulo' },
    { label: 'Seja um Associado', href: '/#associado' },
    { label: 'Contato', href: '/#contato' }
  ];

  const handleNavigation = (href: string) => {
    if (href.startsWith('/#')) {
      // Se estamos em outra página, voltar para home primeiro
      if (window.location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          const element = document.querySelector(href.substring(1));
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      } else {
        const element = document.querySelector(href.substring(1));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    } else {
      navigate(href);
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <motion.header
      style={{ backgroundColor: headerBackground }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'shadow-lg backdrop-blur-sm' : ''
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-8 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <motion.img 
              src={logo} 
              alt="Rede Construir" 
              className="h-12"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            />
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-8">
            {menuItems.map((item, index) => (
              <motion.button
                key={index}
                onClick={() => handleNavigation(item.href)}
                className="text-white hover:text-[#FFC400] transition-colors duration-200 relative group font-medium"
                whileHover={{ y: -2 }}
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FFC400] group-hover:w-full transition-all duration-200"></span>
              </motion.button>
            ))}
          </nav>

          {/* CTA and Login */}
          <div className="hidden lg:flex items-center gap-4">
            <Button onClick={() => handleNavigation('/#associado')}>
              Quero me associar
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="lg:hidden bg-[#0A3D91] border-t border-white/10"
        >
          <nav className="px-8 py-4 flex flex-col gap-4">
            {menuItems.map((item, index) => (
              <button
                key={index}
                onClick={() => handleNavigation(item.href)}
                className="text-white hover:text-[#FFC400] transition-colors py-2 text-left"
              >
                {item.label}
              </button>
            ))}
            <Button className="w-full" onClick={() => handleNavigation('/#associado')}>
              Quero me associar
            </Button>
          </nav>
        </motion.div>
      )}
    </motion.header>
  );
}