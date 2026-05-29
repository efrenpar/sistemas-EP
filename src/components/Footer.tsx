import React from 'react';
import { Section } from '../types';
import { Globe, Mail, Heart, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  setActiveSection: (section: Section) => void;
}

export default function Footer({ setActiveSection }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (section: Section) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0e0e0e] w-full py-16 px-6 md:px-16 border-t border-[#474551] mt-auto">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-12 md:gap-x-8">
          
          {/* Brand Info */}
          <div className="md:col-span-4 flex flex-col gap-6">
            <div 
              onClick={() => handleNavClick(Section.Inicio)}
              className="flex items-center gap-3 cursor-pointer w-fit group"
            >
              <img 
                alt="Sistemas EP Logo" 
                className="h-9 w-9 object-contain group-hover:rotate-6 transition-transform"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-6EjeqIYx2jPgg_wg-hmHvaxofiW7iAl_tSSyHlSDINiEIVolvRiRieqHxma--K2UT2f6UdPXbREm_6G3tBHXl5nfI2VdqhSsdJdes_x0mCKz0kVd0l4XAIE8TEPuZd1USU-ypyPdjHiyp3FC5SeH-ZfHhNusyTO6LJSqCKNrhA-6W0f8MC4N0NWeeL_qo6ieMIOFSN8jvhOuK-MUMDVQHm3EkVzMTitLLd8MdSDDjEpuMvo-f-HakLv5-v9xo3bYAoTbsSjSJWo"
              />
              <span className="font-headline text-lg font-bold text-[#c5c0ff] group-hover:text-white transition-colors">
                Sistemas EP
              </span>
            </div>
            
            <p className="font-sans text-sm text-[#c8c4d3] max-w-xs leading-relaxed">
              Agilizando procesos con soluciones de software innovadoras y escalables para el mercado global de alto nivel.
            </p>
            
            <div className="flex gap-4">
              <a 
                href="#services" 
                onClick={(e) => { e.preventDefault(); handleNavClick(Section.Servicios); }}
                className="w-10 h-10 rounded-full border border-[#474551] flex items-center justify-center text-[#c8c4d3] hover:bg-[#c5c0ff] hover:text-[#2c2374] hover:border-[#c5c0ff] transition-all duration-300"
              >
                <Globe size={18} />
              </a>
              <a 
                href="#contact" 
                onClick={(e) => { e.preventDefault(); handleNavClick(Section.Contacto); }}
                className="w-10 h-10 rounded-full border border-[#474551] flex items-center justify-center text-[#c8c4d3] hover:bg-[#77d3ed] hover:text-[#003641] hover:border-[#77d3ed] transition-all duration-300"
              >
                <Mail size={18} />
              </a>
              <a 
                href="#presupuesto" 
                onClick={(e) => { e.preventDefault(); handleNavClick(Section.Presupuesto); }}
                className="w-10 h-10 rounded-full border border-[#474551] flex items-center justify-center text-[#c8c4d3] hover:bg-[#ffb3b6] hover:text-[#40000c] hover:border-[#ffb3b6] transition-all duration-300"
              >
                <ArrowUpRight size={18} />
              </a>
            </div>
          </div>

          {/* Links Column 1: Empresa */}
          <div className="md:col-span-2 flex flex-col gap-6">
            <h5 className="font-mono text-[#c5c0ff] uppercase text-xs tracking-widest font-semibold">
              Empresa
            </h5>
            <ul className="flex flex-col gap-3 text-sm">
              <li>
                <button onClick={() => handleNavClick(Section.Nosotros)} className="text-[#c8c4d3] hover:text-[#c5c0ff] transition-colors text-left">
                  Sobre Nosotros
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick(Section.Servicios)} className="text-[#c8c4d3] hover:text-[#c5c0ff] transition-colors text-left">
                  Servicios
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick(Section.Contacto)} className="text-[#c8c4d3] hover:text-[#c5c0ff] transition-colors text-left">
                  Carreras
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick(Section.Contacto)} className="text-[#c8c4d3] hover:text-[#c5c0ff] transition-colors text-left">
                  Contacto
                </button>
              </li>
            </ul>
          </div>

          {/* Links Column 2: Soporte */}
          <div className="md:col-span-2 flex flex-col gap-6">
            <h5 className="font-mono text-[#c5c0ff] uppercase text-xs tracking-widest font-semibold">
              Soporte
            </h5>
            <ul className="flex flex-col gap-3 text-sm">
              <li>
                <button onClick={() => handleNavClick(Section.Contacto)} className="text-[#c8c4d3] hover:text-[#c5c0ff] transition-colors text-left">
                  Ayuda
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick(Section.Servicios)} className="text-[#c8c4d3] hover:text-[#c5c0ff] transition-colors text-left">
                  Documentación
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick(Section.Contacto)} className="text-[#c8c4d3] hover:text-[#c5c0ff] transition-colors text-left">
                  Estado API
                </button>
              </li>
            </ul>
          </div>

          {/* Legal Column */}
          <div className="md:col-span-4 flex flex-col gap-6">
            <h5 className="font-mono text-[#c5c0ff] uppercase text-xs tracking-widest font-semibold">
              Legal
            </h5>
            <ul className="flex flex-col gap-3 text-sm">
              <li>
                <a href="#terminos" className="text-[#c8c4d3] hover:text-[#c5c0ff] transition-colors">
                  Términos y Condiciones
                </a>
              </li>
              <li>
                <a href="#privacidad" className="text-[#c8c4d3] hover:text-[#c5c0ff] transition-colors">
                  Política de Privacidad
                </a>
              </li>
              <li>
                <a href="#legal" className="text-[#c8c4d3] hover:text-[#c5c0ff] transition-colors">
                  Aviso Legal
                </a>
              </li>
              <li>
                <a href="#cookies" className="text-[#c8c4d3] hover:text-[#c5c0ff] transition-colors">
                  Cookies
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Footer Section */}
        <div className="mt-16 pt-8 border-t border-[#474551] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-sans text-xs text-[#c8c4d3]">
            © {currentYear} Sistemas EP. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-6">
            <span className="font-sans text-[10px] tracking-widest text-[#c8c4d3]/60 uppercase">
              Diseñado con excelencia
            </span>
            <div className="h-px w-8 bg-[#474551]"></div>
            <span className="font-mono text-[#c5c0ff] text-xs font-bold uppercase">
              ESP
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
