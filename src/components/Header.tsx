import React, { useState } from 'react';
import { Section } from '../types';
import { Menu, X, FileSpreadsheet } from 'lucide-react';

interface HeaderProps {
  activeSection: Section;
  setActiveSection: (section: Section) => void;
}

export default function Header({ activeSection, setActiveSection }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Inicio', value: Section.Inicio },
    { label: 'Servicios', value: Section.Servicios },
    { label: 'Nosotros', value: Section.Nosotros },
    { label: 'Contacto', value: Section.Contacto },
  ];

  const handleNavClick = (section: Section) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-[#131313]/90 backdrop-blur-md border-b border-[#474551] shadow-slate-900/50 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 md:px-12 py-4">
        {/* Logo and Brand */}
        <div 
          onClick={() => handleNavClick(Section.Inicio)} 
          className="flex items-center gap-3 cursor-pointer group"
        >
          <img 
            alt="Sistemas EP Logo" 
            className="h-10 w-10 object-contain group-hover:rotate-6 transition-transform duration-300"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-6EjeqIYx2jPgg_wg-hmHvaxofiW7iAl_tSSyHlSDINiEIVolvRiRieqHxma--K2UT2f6UdPXbREm_6G3tBHXl5nfI2VdqhSsdJdes_x0mCKz0kVd0l4XAIE8TEPuZd1USU-ypyPdjHiyp3FC5SeH-ZfHhNusyTO6LJSqCKNrhA-6W0f8MC4N0NWeeL_qo6ieMIOFSN8jvhOuK-MUMDVQHm3EkVzMTitLLd8MdSDDjEpuMvo-f-HakLv5-v9xo3bYAoTbsSjSJWo"
          />
          <span className="font-headline text-xl md:text-2xl font-bold tracking-tight text-[#c5c0ff] group-hover:text-white transition-colors">
            Sistemas EP
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.value}
              onClick={() => handleNavClick(item.value)}
              className={`text-sm font-medium transition-all duration-300 relative py-1 hover:text-white active:scale-95 ${
                activeSection === item.value 
                  ? 'text-[#c5c0ff] font-semibold after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#c5c0ff]' 
                  : 'text-[#c8c4d3] hover:text-[#c5c0ff]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Header Action Button (Desktop Only) */}
        <div className="hidden md:flex items-center">
          <button
            onClick={() => handleNavClick(Section.Presupuesto)}
            className={`flex items-center gap-2 font-mono text-xs uppercase tracking-wider bg-[#c5c0ff] text-[#2c2374] font-semibold px-5 py-2.5 rounded hover:bg-[#c5c0ff]/95 hover:shadow-lg hover:shadow-[#77d3ed]/10 transition-all duration-300 active:scale-95 ${
              activeSection === Section.Presupuesto ? 'ring-2 ring-[#77d3ed]' : ''
            }`}
          >
            <FileSpreadsheet size={16} />
            Pedir Presupuesto
          </button>
        </div>

        {/* Mobile Hamburguer Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-[#c8c4d3] hover:text-white transition-colors p-1 focus:outline-none"
        >
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menubar Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-[73px] left-0 w-full bg-[#1c1b1b] border-b border-[#474551] py-5 px-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-200">
          {navItems.map((item) => (
            <button
              key={item.value}
              onClick={() => handleNavClick(item.value)}
              className={`text-left text-base font-medium py-2 transition-all duration-200 ${
                activeSection === item.value 
                  ? 'text-[#c5c0ff] pl-2 border-l-2 border-[#c5c0ff]' 
                  : 'text-[#c8c4d3] hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick(Section.Presupuesto)}
            className="flex items-center justify-center gap-2 w-full font-mono text-xs uppercase tracking-wider bg-[#c5c0ff] text-[#2c2374] font-semibold py-3 rounded-lg hover:bg-white transition-colors"
          >
            <FileSpreadsheet size={16} />
            Pedir Presupuesto
          </button>
        </div>
      )}
    </header>
  );
}
