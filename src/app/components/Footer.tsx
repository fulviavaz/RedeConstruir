import { Phone, Mail, MapPinned, Facebook, Instagram, Youtube } from 'lucide-react';
import { Link } from 'react-router';
export function Footer() {
  return (
    <footer className="bg-[#0A3D91] text-white py-16 px-8">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-12">
          {/* Column 1 - Brand */}
          <div>
            <Link to="/" className="inline-block mb-4">
              <span className="text-white font-bold text-xl tracking-wide">
                <span className="text-[#FFC400]">Rede</span> Construir
              </span>
            </Link>
            <p className="text-white/70 leading-relaxed">
              Fortalecendo lojistas e construindo resultados desde 1997.
            </p>
          </div>

          {/* Column 2 - Contact */}
          <div>
            <h3 className="mb-4 text-[#FFC400]">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Phone className="w-5 h-5 text-[#FFC400] flex-shrink-0 mt-0.5" />
                <a href="tel:+551193406175" className="text-white/70 hover:text-[#FFC400] transition-colors">
                  (11) 9340-66175
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-5 h-5 text-[#FFC400] flex-shrink-0 mt-0.5" />
                <a href="mailto:redeconstruirsp@gmail.com" className="text-white/70 hover:text-[#FFC400] transition-colors">
                  redeconstruirsp@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPinned className="w-5 h-5 text-[#FFC400] flex-shrink-0 mt-0.5" />
                <span className="text-white/70">Av. Utinga, 23, Santo André, SP, Brazil</span>
              </li>
            </ul>

            {/* Social Media */}
            <div className="flex gap-4 mt-6">
              <a 
                href="https://www.facebook.com/redeconstruirsp" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white/70 hover:text-[#FFC400] transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-6 h-6" />
              </a>
              <a 
                href="https://www.instagram.com/redeconstruirsp/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white/70 hover:text-[#FFC400] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a 
                href="https://www.youtube.com/@redeconstruirsp" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white/70 hover:text-[#FFC400] transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60">
            <p>© 2026 Rede Construir. Todos os direitos reservados.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-[#FFC400] transition-colors">Política de Privacidade</a>
              <a href="#" className="hover:text-[#FFC400] transition-colors">Termos de Uso</a>
            </div>
            <p>CNPJ: 00.000.000/0001-00</p>
          </div>
        </div>
      </div>
    </footer>
  );
}