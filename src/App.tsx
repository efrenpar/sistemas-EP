import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ServiceCard from './components/ServiceCard';
import SuccessStoryCard from './components/SuccessStoryCard';
import BudgetEstimator from './components/BudgetEstimator';
import { Section, Service } from './types';
import { SERVICES_DATA, SUCCESS_STORIES, TEAM_MEMBERS } from './data';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  Send, 
  Check, 
  Users, 
  Cpu, 
  Shield, 
  Globe, 
  Sparkles,
  Award,
  BookOpen,
  FolderLock,
  Network,
  Gauge
} from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>(Section.Inicio);
  const [selectedDetailedService, setSelectedDetailedService] = useState<Service | null>(null);
  
  // Custom interactive Contact form states
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // Quick preset project select for Budget Estimator
  const [estimatorPresetType, setEstimatorPresetType] = useState<string>('Web App Dashboard');

  const handleServiceSelect = (service: Service) => {
    setSelectedDetailedService(service);
  };

  const jumpToEstimator = (projectTypePreset: string) => {
    setEstimatorPresetType(projectTypePreset);
    setSelectedDetailedService(null);
    setActiveSection(Section.Presupuesto);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMessage) return;
    setContactSubmitted(true);
  };

  const handleResetContact = () => {
    setContactName('');
    setContactEmail('');
    setContactMessage('');
    setContactSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-[#131313] text-[#e5e2e1] flex flex-col font-sans select-none antialiased">
      
      {/* Upper Navigation bar */}
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* Main Orchestration container with smooth slide & fade animations */}
      <main className="flex-grow pt-[85px] md:pt-[105px] max-w-7xl mx-auto w-full px-6 md:px-12 pb-20">
        
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="w-full"
          >
            {activeSection === Section.Inicio && (
              <div className="space-y-20">
                {/* HERO BLOCK WITH AMBIENT GRADIENT & PARALLAX CLOUD BACKDROP */}
                <section className="relative rounded-2xl overflow-hidden min-h-[65vh] flex items-center justify-center bg-[#1c1b1b] border border-[#474551] shadow-2xl">
                  {/* Backdrop image from user mockup */}
                  <div className="absolute inset-0 z-0 select-none pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-r from-[#131313] via-[#1c1b1b]/80 to-transparent z-10"></div>
                    <img 
                      alt="Sistemas EP Cloud Solutions Backdrop" 
                      className="w-full h-full object-cover opacity-40 scale-105"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAO4vYJxoVR9C1n9t5F5Hk2LaaJcYQANlwXFyGaN6CRStr-zXVKxcdSgLw1vV6kcjTeVY1DczEAC5_gG7y1fzyHMvMut_5R5rg7OSaoDv818efGXuGK0fi_YkNiP1cGvbIxN0G4JHXh23fJCjWGFO0UQ9iP7EXbXk0v1Gn-Ka7_mornlTIAarEEQ2uMP201OzBcnawr5e-ixDbF6dsF6inZSpLri-IxaMXr7R723CQ-sfE0mncIosgBpOufHxbTSg1XHuuh7i0LgWU"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="relative z-10 w-full grid grid-cols-1 md:grid-cols-12 gap-10 px-6 sm:px-10 md:px-16 py-14 md:py-20">
                    <div className="col-span-1 md:col-span-7 flex flex-col justify-center text-left space-y-6">
                      <span className="font-mono text-[10px] text-[#c8c4d3] uppercase tracking-[0.2em] inline-block px-3 py-1.5 bg-[#474551]/30 rounded-full border border-[#474551]/60 w-max select-none">
                        ● Innovación Tecnológica
                      </span>
                      
                      <h1 className="font-headline text-4xl sm:text-5xl md:text-5xl lg:text-6xl text-white font-extrabold leading-none tracking-tight">
                        Soluciones de Software<br />
                        <span className="text-[#c5c0ff] bg-gradient-to-r from-[#c5c0ff] to-[#77d3ed] bg-clip-text text-transparent">a medida</span>
                      </h1>
                      
                      <p className="font-sans text-sm sm:text-base text-[#c8c4d3] max-w-xl leading-relaxed">
                        Transformamos ideas complejas en arquitecturas digitales escalables. Optimizamos procesos corporativos con tecnología de precisión y desarrollo de alto rendimiento.
                      </p>
                      
                      <div className="flex flex-col sm:flex-row gap-3 pt-2 w-full sm:w-auto">
                        <button 
                          onClick={() => {
                            setActiveSection(Section.Presupuesto);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="bg-[#c5c0ff] text-[#2c2374] font-bold px-8 py-4 rounded-lg font-mono text-xs uppercase tracking-wider hover:bg-white hover:shadow-xl hover:shadow-[#c5c0ff]/10 transition-all duration-300 active:scale-95 flex items-center justify-center gap-2 group border border-transparent shadow-lg shadow-[#c5c0ff]/5"
                        >
                          Iniciar Proyecto <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button 
                          onClick={() => {
                            setActiveSection(Section.Servicios);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="border border-[#474551]/80 text-[#e5e2e1] hover:text-white hover:bg-white/5 hover:border-[#c5c0ff] px-8 py-4 rounded-lg font-mono text-xs uppercase tracking-wider font-semibold transition-all duration-300 active:scale-95 text-center"
                        >
                          Nuestros Servicios
                        </button>
                      </div>
                    </div>

                    {/* Highly stylized Scheduling Grid Decorative Panel matching visual image */}
                    <div className="col-span-1 md:col-span-5 flex items-center justify-center">
                      <div className="w-full max-w-md bg-[#131313]/90 rounded-2xl border border-[#474551]/30 p-6 md:p-8 relative overflow-hidden shadow-2xl backdrop-blur-md">
                        {/* CSS grid backdrop line elements */}
                        <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 opacity-15 pointer-events-none">
                          {Array.from({ length: 36 }).map((_, i) => (
                            <div key={i} className="border-b border-r border-[#474551]/40"></div>
                          ))}
                        </div>

                        {/* Top bar */}
                        <div className="flex items-center gap-2 border-b border-[#474551]/20 pb-4 mb-4 relative z-10">
                          <div className="w-2.5 h-2.5 rounded-full bg-red-500/60"></div>
                          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60"></div>
                          <div className="w-2.5 h-2.5 rounded-full bg-green-500/60"></div>
                          <span className="font-mono text-[9px] text-[#c8c4d3]/60 uppercase ml-auto tracking-widest">Pipeline Status</span>
                        </div>

                        {/* Faux scheduling task bars representing workloads */}
                        <div className="space-y-3.5 relative z-10 font-mono text-xs">
                          {/* Item 1 */}
                          <div className="space-y-1.5">
                            <div className="flex justify-between text-[9px] text-[#c8c4d3]">
                              <span>Core API Engine</span>
                              <span className="text-[#77d3ed]">active</span>
                            </div>
                            <div className="w-full bg-[#202020] h-3 rounded-md overflow-hidden p-[1px] border border-[#474551]/20">
                              <div className="bg-gradient-to-r from-[#c5c0ff] to-[#77d3ed] h-full rounded-sm w-[85%] animate-pulse"></div>
                            </div>
                          </div>

                          {/* Item 2 */}
                          <div className="space-y-1.5">
                            <div className="flex justify-between text-[9px] text-[#c8c4d3]">
                              <span>React Native Mobile Build</span>
                              <span className="text-[#ffdada]">monitoring</span>
                            </div>
                            <div className="w-full bg-[#202020] h-3 rounded-md overflow-hidden p-[1px] border border-[#474551]/20">
                              <div className="bg-gradient-to-r from-[#ffb3b6] to-[#4b4495] h-full rounded-sm w-[60%]"></div>
                            </div>
                          </div>

                          {/* Item 3 */}
                          <div className="space-y-1.5">
                            <div className="flex justify-between text-[9px] text-[#c8c4d3]">
                              <span>Automated Security Audit</span>
                              <span className="text-green-400">98% pass</span>
                            </div>
                            <div className="w-full bg-[#202020] h-3 rounded-md overflow-hidden p-[1px] border border-[#474551]/20">
                              <div className="bg-gradient-to-r from-[#77d3ed] to-green-400 h-full rounded-sm w-[98%]"></div>
                            </div>
                          </div>

                          {/* Item 4 */}
                          <div className="space-y-1.5">
                            <div className="flex justify-between text-[9px] text-[#c8c4d3]">
                              <span>Stripe Integrations</span>
                              <span className="text-[#c5c0ff]">verified</span>
                            </div>
                            <div className="w-full bg-[#202020] h-3 rounded-md overflow-hidden p-[1px] border border-[#474551]/20 pb-4">
                              <div className="bg-[#4b4495] h-full rounded-sm w-[40%]"></div>
                            </div>
                          </div>
                        </div>

                        {/* Ambient underglow */}
                        <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-[#77d3ed]/20 rounded-full blur-xl"></div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* OUR SERVICES SECTION (Landing presentation summary) */}
                <section className="space-y-12">
                  <div className="text-center space-y-3">
                    <span className="text-[10px] font-mono text-[#77d3ed] uppercase tracking-widest bg-[#77d3ed]/5 px-3 py-1 rounded-full border border-[#77d3ed]/10">
                      Capacidades Principales
                    </span>
                    <h2 className="font-headline text-3xl font-bold text-[#c5c0ff]">
                      Nuestros Servicios
                    </h2>
                    <div className="h-0.5 w-16 bg-[#77d3ed] mx-auto rounded-full"></div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {SERVICES_DATA.map((service) => (
                      <ServiceCard 
                        key={service.id} 
                        service={service} 
                        onSelect={handleServiceSelect} 
                      />
                    ))}
                  </div>
                </section>

                {/* TRUST / SUCCESS STORIES SECTION */}
                <section className="space-y-12">
                  <div className="text-center space-y-3">
                    <span className="text-[10px] font-mono text-[#c5c0ff] uppercase tracking-widest bg-[#c5c0ff]/5 px-3 py-1 rounded-full border border-[#c5c0ff]/10">
                      Resultados Medibles
                    </span>
                    <h2 className="font-headline text-3xl font-bold text-white">
                      Casos de Éxito
                    </h2>
                    <div className="h-0.5 w-16 bg-[#c5c0ff] mx-auto rounded-full"></div>
                    <p className="text-sm text-[#c8c4d3] max-w-xl mx-auto leading-relaxed pt-2">
                      Conoce cómo hemos ayudado a empresas líderes globales a transformar su realidad tecnológica y operativa.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {SUCCESS_STORIES.map((story) => (
                      <SuccessStoryCard key={story.id} story={story} />
                    ))}
                  </div>
                </section>

                {/* WHY CHOOSE US / POR QUE ELEGIRNOS SECTION */}
                <section className="space-y-12">
                  <div className="text-center space-y-3">
                    <span className="text-[10px] font-mono text-[#77d3ed] uppercase tracking-widest bg-[#77d3ed]/5 px-3 py-1 rounded-full border border-[#77d3ed]/10">
                      Nuestra Metodología
                    </span>
                    <h2 className="font-headline text-3xl font-bold text-white">
                      ¿Por qué elegirnos?
                    </h2>
                    <div className="h-0.5 w-16 bg-[#77d3ed] mx-auto rounded-full"></div>
                    <p className="text-sm text-[#c8c4d3] max-w-xl mx-auto leading-relaxed pt-2">
                      Garantizamos que cada línea de código tenga un propósito estratégico enfocado en el retorno de inversión y la robustez.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Item 1 */}
                    <div className="bg-[#1c1b1b] border border-[#474551]/60 p-8 rounded-xl hover:border-[#c5c0ff] transition-all duration-300 flex flex-col gap-4">
                      <div className="w-12 h-12 rounded-lg bg-[#c5c0ff]/10 flex items-center justify-center text-[#c5c0ff] self-start">
                        <Network size={22} />
                      </div>
                      <h4 className="font-headline text-lg font-bold text-white">
                        Arquitectura Escalable
                      </h4>
                      <p className="font-sans text-xs text-[#c8c4d3] leading-relaxed">
                        Sistemas diseñados para crecer con tu empresa, utilizando microservicios y despliegues en la nube de alta disponibilidad listos para millones de peticiones.
                      </p>
                    </div>

                    {/* Item 2 */}
                    <div className="bg-[#1c1b1b] border border-[#474551]/60 p-8 rounded-xl hover:border-[#77d3ed] transition-all duration-300 flex flex-col gap-4">
                      <div className="w-12 h-12 rounded-lg bg-[#77d3ed]/10 flex items-center justify-center text-[#77d3ed] self-start">
                        <Shield size={22} />
                      </div>
                      <h4 className="font-headline text-lg font-bold text-white">
                        Seguridad Empresarial
                      </h4>
                      <p className="font-sans text-xs text-[#c8c4d3] leading-relaxed">
                        Implementamos protocolos de seguridad robustos, sanitización contra inyecciones y encriptación de datos militar para proteger la información crítica.
                      </p>
                    </div>

                    {/* Item 3 */}
                    <div className="bg-[#1c1b1b] border border-[#474551]/60 p-8 rounded-xl hover:border-[#ffb3b6] transition-all duration-300 flex flex-col gap-4">
                      <div className="w-12 h-12 rounded-lg bg-[#ffb3b6]/10 flex items-center justify-center text-[#ffb3b6] self-start">
                        <Gauge size={22} />
                      </div>
                      <h4 className="font-headline text-lg font-bold text-white">
                        Rendimiento Óptimo
                      </h4>
                      <p className="font-sans text-xs text-[#c8c4d3] leading-relaxed">
                        Optimización extrema de código, bases de datos optimizadas y cache inteligente para garantizar tiempos de respuesta ultra-bajos e inmunidad al lag.
                      </p>
                    </div>
                  </div>
                </section>

                {/* QUICK CONNECT ENGAGEMENT CALLOUT */}
                <section className="bg-gradient-to-r from-[#1c1b1b] to-[#131313] rounded-xl border border-[#474551] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
                  <div className="space-y-2 max-w-xl">
                    <h4 className="font-headline text-xl md:text-2xl font-bold text-white">
                      ¿Necesitas un presupuesto de ingeniería detallado?
                    </h4>
                    <p className="text-xs md:text-sm text-[#c8c4d3] leading-relaxed">
                      Utiliza nuestro generador de estimaciones interactivas por IA. Recibe plazos reales, stack tecnológico detallado y cronograma técnico estructurado en menos de 10 segundos.
                    </p>
                  </div>
                  <div>
                    <button 
                      onClick={() => setActiveSection(Section.Presupuesto)}
                      className="bg-[#77d3ed] text-[#003641] font-bold font-mono text-xs uppercase tracking-wider px-6 py-3.5 rounded hover:bg-white transition-all active:scale-95 shrink-0"
                    >
                      Calcular Presupuesto con IA &rarr;
                    </button>
                  </div>
                </section>

              </div>
            )}

            {activeSection === Section.Servicios && (
              <div className="space-y-12">
                <div className="space-y-3">
                  <span className="text-xs font-mono text-[#77d3ed] uppercase tracking-widest">Soluciones Robustas</span>
                  <h2 className="font-headline text-3xl md:text-4xl font-bold text-[#c5c0ff]">Nuestra Oferta Tecnológica</h2>
                  <p className="text-sm text-[#c8c4d3] max-w-2xl leading-relaxed">
                    Diseñamos sistemas con arquitecturas sólidas preparadas para soportar tráfico masivo y regulaciones de seguridad estrictas. Conoce nuestras áreas de desarrollo clave.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {SERVICES_DATA.map((service) => (
                    <ServiceCard 
                      key={service.id} 
                      service={service} 
                      onSelect={handleServiceSelect} 
                    />
                  ))}
                </div>

                {/* Technical principles presentation */}
                <div className="bg-[#1c1b1b] rounded-xl border border-[#474551] p-8 md:p-10 grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                  <div className="space-y-3">
                    <div className="text-[#c5c0ff]"><Cpu size={28} /></div>
                    <h4 className="text-base font-bold text-white">Eficiencia en Código</h4>
                    <p className="text-xs text-[#c8c4d3] leading-relaxed">
                      Soportamos implementaciones asíncronas, optimización de caché a nivel base, y minimizamos el bundle weight de cliente para asegurar velocidades óptimas de carga.
                    </p>
                  </div>
                  <div className="space-y-3">
                    <div className="text-[#77d3ed]"><Shield size={28} /></div>
                    <h4 className="text-base font-bold text-white">Ciberseguridad por Diseño</h4>
                    <p className="text-xs text-[#c8c4d3] leading-relaxed">
                      Adoptamos metodologías OWASP Top 10, sanitización rigurosa de base de datos contra inyecciones SQL, y resguardo firme de tokens de sesión con cifrados modernos.
                    </p>
                  </div>
                  <div className="space-y-3">
                    <div className="text-[#ffb3b6]"><Globe size={28} /></div>
                    <h4 className="text-base font-bold text-white">Multiplataforma Nativo</h4>
                    <p className="text-xs text-[#c8c4d3] leading-relaxed">
                      Compilamos fuentes de un solo código base logrando rendimientos de hardware nativos para smartphones y portales web fluidos y adaptativos.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeSection === Section.Nosotros && (
              <div className="space-y-16">
                
                {/* Brand Story DNA */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                  <div className="md:col-span-7 space-y-4">
                    <span className="text-xs font-mono text-[#ffb3b6] uppercase tracking-widest">Sistemas EP DNA</span>
                    <h2 className="font-headline text-3xl md:text-4xl font-bold text-white">
                      Ingeniería de Software para el crecimiento acelerado
                    </h2>
                    <p className="text-sm text-[#c8c4d3] leading-relaxed">
                      Sistemas EP nació con la visión de cerrar la brecha entre las ideas estratégicas más elevadas y el código de producción impecable. Trabajamos junto a industrias del sector Fintech, eCommerce y HealthTech para modernizar legados y dar forma a sistemas capaces de escalar infinitamente en la nube.
                    </p>
                    <p className="text-sm text-[#c8c4d3] leading-relaxed">
                      No solo programamos soluciones; analizamos el modelo de operación de tu compañía para aconsejar integraciones seguras, flujos automatizados de testeo, e infraestructura optimizada que evite sobrecostos de alojamiento.
                    </p>
                    
                    <div className="flex flex-wrap gap-4 pt-4">
                      <div className="flex items-center gap-2 bg-[#131313] px-3 py-1.5 rounded border border-[#474551] text-xs text-white">
                        <Award size={15} className="text-[#77d3ed]" /> Certificación Cloud Partner
                      </div>
                      <div className="flex items-center gap-2 bg-[#131313] px-3 py-1.5 rounded border border-[#474551] text-xs text-white">
                        <BookOpen size={15} className="text-[#c5c0ff]" /> DevOps Integrado
                      </div>
                      <div className="flex items-center gap-2 bg-[#131313] px-3 py-1.5 rounded border border-[#474551] text-xs text-white">
                        <FolderLock size={15} className="text-[#ffb3b6]" /> ISO 27001 Estilo
                      </div>
                    </div>
                  </div>
                  <div className="md:col-span-5">
                    <div className="border border-[#474551] p-2 rounded-2xl bg-[#20201f] relative group overflow-hidden shadow-2xl">
                      <img 
                        alt="Workspace Innovation Office" 
                        className="rounded-xl w-full h-80 object-cover opacity-85 hover:scale-[1.02] transition-all duration-500"
                        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=600&h=400"
                      />
                    </div>
                  </div>
                </div>

                {/* TEAM GRID SHOWCASE */}
                <div className="space-y-10">
                  <div className="text-center space-y-2">
                    <h3 className="font-headline text-2xl font-bold text-[#c5c0ff]">Nuestro Liderazgo Técnico</h3>
                    <p className="text-xs text-[#c8c4d3] max-w-lg mx-auto leading-relaxed">
                      Especialistas en arquitectura móvil, seguridad de datos corporativa y consultoría de automatización avanzada.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                    {TEAM_MEMBERS.map((member, i) => (
                      <div 
                        key={i} 
                        className="bg-[#1c1b1b] border border-[#474551] p-6 rounded-xl space-y-4 hover:border-[#c5c0ff] transition-all duration-300"
                      >
                        <img 
                          alt={member.name}
                          className="w-20 h-20 rounded-full object-cover border-2 border-[#77d3ed]"
                          src={member.image}
                        />
                        <div>
                          <h4 className="font-headline text-base font-bold text-white">{member.name}</h4>
                          <span className="text-[10px] font-mono text-[#77d3ed] uppercase tracking-wider">{member.role}</span>
                        </div>
                        <p className="text-xs text-[#c8c4d3] leading-relaxed">
                          {member.bio}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {activeSection === Section.Contacto && (
              <div className="max-w-4xl mx-auto space-y-12">
                
                <div className="text-center space-y-2">
                  <span className="text-xs font-mono text-[#77d3ed] uppercase tracking-widest">Contacto Directo</span>
                  <h2 className="font-headline text-3xl font-bold text-white">Háblanos de tu próximo proyecto</h2>
                  <p className="text-sm text-[#c8c4d3] max-w-xl mx-auto">
                    Si deseas consultoría directa, soporte técnico o iniciar un proyecto, completa el formulario de abajo. Respondemos rápidamente de lunes a viernes.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                  {/* Left Column info */}
                  <div className="md:col-span-5 bg-[#1c1b1b] p-6 md:p-8 rounded-xl border border-[#474551]/60 space-y-6 flex flex-col justify-between">
                    <div className="space-y-4">
                      <h4 className="font-headline text-lg font-bold text-[#c5c0ff]">Sede Sistemas EP</h4>
                      <p className="text-xs text-[#c8c4d3] leading-relaxed">
                        Paseo de la Castellana 140<br />
                        Madrid, España 28046<br /><br />
                        <strong>Email de atención:</strong>info@sistemasep.com<br />
                        <strong>Soporte Técnico:</strong>+34 91 140 2212
                      </p>
                    </div>

                    <div className="space-y-2 bg-[#131313] p-4 rounded border border-[#474551]/30">
                      <span className="text-[10px] font-mono text-[#77d3ed] uppercase block">Horas hábiles</span>
                      <p className="text-xs text-[#c8c4d3] leading-relaxed">
                        Lunes a Viernes de 9:00 a 18:30 (CET / Madrid)<br />
                        Soporte crítico 24/7 disponible para clientes con SLA premium activo.
                      </p>
                    </div>
                  </div>

                  {/* Contact Form right column */}
                  <div className="md:col-span-7 bg-[#1c1b1b] p-6 md:p-8 rounded-xl border border-[#474551] relative">
                    {contactSubmitted ? (
                      <div className="flex flex-col items-center justify-center text-center py-10">
                        <div className="w-12 h-12 bg-[#77d3ed]/10 text-[#77d3ed] border border-[#77d3ed]/20 rounded-full flex items-center justify-center mb-4">
                          <Check size={24} />
                        </div>
                        <h4 className="font-headline text-base font-bold text-white">¡Mensaje Enviado con Éxito!</h4>
                        <p className="text-xs text-[#c8c4d3] mt-2 max-w-xs leading-relaxed">
                          Hemos registrado sus datos de contacto en nuestro CRM. Un ejecutivo comercial de Sistemas EP le contactará vía email para agendar una llamada.
                        </p>
                        <button 
                          onClick={handleResetContact}
                          className="mt-6 text-xs text-[#c5c0ff] hover:underline hover:text-white transition-colors"
                        >
                          Enviar otro mensaje
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleContactSubmit} className="space-y-5">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-mono text-[#c5c0ff] uppercase">Nombre Completo</label>
                          <input 
                            type="text" 
                            required
                            placeholder="Ingrese su nombre y apellido" 
                            value={contactName}
                            onChange={(e) => setContactName(e.target.value)}
                            className="w-full bg-[#131313] border border-[#474551] rounded text-white text-xs px-3 py-2.5 focus:outline-none focus:border-[#77d3ed]"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[10px] font-mono text-[#c5c0ff] uppercase">Correo Corporativo</label>
                          <input 
                            type="email" 
                            required
                            placeholder="ejemplo@empresa.com" 
                            value={contactEmail}
                            onChange={(e) => setContactEmail(e.target.value)}
                            className="w-full bg-[#131313] border border-[#474551] rounded text-white text-xs px-3 py-2.5 focus:outline-none focus:border-[#77d3ed]"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[10px] font-mono text-[#c5c0ff] uppercase">Mensaje o Requerimientos</label>
                          <textarea 
                            required
                            placeholder="Cuéntanos brevemente sobre las necesidades de su empresa o software deseado..." 
                            rows={4}
                            value={contactMessage}
                            onChange={(e) => setContactMessage(e.target.value)}
                            className="w-full bg-[#131313] border border-[#474551] rounded text-white text-xs px-3 py-2.5 focus:outline-none focus:border-[#77d3ed]"
                          ></textarea>
                        </div>

                        <button 
                          type="submit"
                          className="w-full bg-[#c5c0ff] text-[#2c2374] font-semibold text-xs py-3 rounded hover:bg-white active:scale-95 transition-all text-center flex items-center justify-center gap-2"
                        >
                          <Send size={14} /> Enviar Mensaje
                        </button>
                      </form>
                    )}
                  </div>
                </div>

              </div>
            )}

            {activeSection === Section.Presupuesto && (
              <div className="space-y-8 max-w-5xl mx-auto">
                <div className="text-center space-y-2">
                  <span className="text-xs font-mono text-[#77d3ed] uppercase tracking-widest">Estudio de Viabilidad</span>
                  <h2 className="font-headline text-3xl font-bold text-white">¿Qué software necesitas crear hoy?</h2>
                  <p className="text-sm text-[#c8c4d3] max-w-xl mx-auto leading-relaxed">
                    Personaliza las características deseadas. El motor calculará un presupuesto inmediato y te sugerirá el stack de base óptimo de forma automática.
                  </p>
                </div>
                
                {/* Embedded dynamic Budget Calculator */}
                <BudgetEstimator initialProjectType={estimatorPresetType} />
              </div>
            )}

          </motion.div>
        </AnimatePresence>

      </main>

      {/* DETAILED SERVICE MODAL (Overlay) */}
      <AnimatePresence>
        {selectedDetailedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop click custom close handler */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDetailedService(null)}
              className="absolute inset-0 bg-black z-0"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#1c1b1b] border border-[#c5c0ff]/30 rounded-xl max-w-2xl w-full p-6 md:p-8 relative z-10 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="space-y-6">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-mono text-[#c5c0ff] bg-[#c5c0ff]/10 border border-[#c5c0ff]/20 px-2.5 py-1 rounded-full uppercase tracking-wider">
                    Servicio Corporativo
                  </span>
                  <button 
                    onClick={() => setSelectedDetailedService(null)}
                    className="text-[#c8c4d3] hover:text-white text-xs font-mono border border-[#474551] px-2 py-1 rounded"
                  >
                    cerrar [x]
                  </button>
                </div>

                <div className="space-y-2">
                  <h3 className="font-headline text-2xl font-bold text-[#c5c0ff]">{selectedDetailedService.title}</h3>
                  <p className="text-sm text-[#c8c4d3] leading-relaxed">
                    {selectedDetailedService.detailedDescription || selectedDetailedService.description}
                  </p>
                </div>

                <div className="space-y-2">
                  <h5 className="text-xs font-mono text-white uppercase tracking-wider">Tecnologías Principales</h5>
                  <div className="flex flex-wrap gap-2">
                    {selectedDetailedService.technologies.map((tech, idx) => (
                      <span key={idx} className="bg-[#131313] border border-[#474551] text-[#77d3ed] font-mono text-xs px-3 py-1 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-[#474551]/60 flex flex-col sm:flex-row gap-4 justify-end">
                  <button 
                    onClick={() => setSelectedDetailedService(null)}
                    className="border border-[#474551] hover:bg-[#131313] text-[#c8c4d3] hover:text-white px-5 py-2.5 rounded font-mono text-xs uppercase"
                  >
                    Volver al listado
                  </button>
                  <button 
                    onClick={() => jumpToEstimator(selectedDetailedService.title)}
                    className="bg-[#77d3ed] text-[#003641] font-bold px-5 py-2.5 rounded font-mono text-xs uppercase hover:bg-white transition-all active:scale-95 text-center"
                  >
                    Cotizar este Proyecto con IA &rarr;
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Bottom Global Footer section */}
      <Footer setActiveSection={setActiveSection} />

    </div>
  );
}
