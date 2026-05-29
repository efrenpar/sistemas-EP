import React, { useState, useEffect } from 'react';
import { ProjectProposal, EstimateOptions } from '../types';
import { 
  Calculator, 
  Layers, 
  Cpu, 
  ShieldCheck, 
  FileCheck, 
  Wand2, 
  RotateCcw, 
  Clock, 
  Sparkles, 
  Server, 
  Mail, 
  Check, 
  Printer,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';

interface BudgetEstimatorProps {
  initialProjectType?: string;
}

export default function BudgetEstimator({ initialProjectType }: BudgetEstimatorProps) {
  const [step, setStep] = useState<number>(1);
  const [projectType, setProjectType] = useState<string>(initialProjectType || 'Web App Dashboard');
  const [platform, setPlatform] = useState<'web' | 'mobile' | 'both' | 'consulting'>('web');
  const [urgency, setUrgency] = useState<'flexible' | 'standard' | 'urgent'>('standard');
  const [description, setDescription] = useState<string>('');
  
  // Interactive features selection state
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  
  // Loading and proposal state
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingMsgIdx, setLoadingMsgIdx] = useState<number>(0);
  const [proposal, setProposal] = useState<ProjectProposal | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Quick contact submission state
  const [clientName, setClientName] = useState<string>('');
  const [clientEmail, setClientEmail] = useState<string>('');
  const [contactSubmitted, setContactSubmitted] = useState<boolean>(false);

  useEffect(() => {
    if (initialProjectType) {
      setProjectType(initialProjectType);
    }
  }, [initialProjectType]);

  const FEATURE_OPTIONS = [
    'Autenticación Segura (MFA, OAuth, JWT)',
    'Panel de Administración y Analíticas (BI)',
    'Integración con Pasarela de Pagos (Stripe / Redsys)',
    'Arquitectura Offline-First con Caché Local',
    'Notificaciones Push en tiempo real',
    'Capacidades de IA Generativa & Agentes virtuales',
    'Generador automático de reportes PDF/Excel',
    'Sistema de Canales de Chat / Mensajería Directa',
    'Sincronización ERP / CRM de Terceros (SAP, Salesforce)',
    'Monitoreo e Ingesta de Datos IoT en Vivo'
  ];

  const LOADING_MESSAGES = [
    'Estableciendo canal seguro con Sistemas EP Analytics...',
    'Interrogando al modelo de arquitectura avanzada sobre requerimientos...',
    'Configurando tecnologías ideales para asegurar escalabilidad...',
    'Calculando estimación de recursos de desarrollo e hitos críticos...',
    'Maquetando presupuesto corporativo personalizado...'
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (loading) {
      interval = setInterval(() => {
        setLoadingMsgIdx((prev) => (prev + 1) % LOADING_MESSAGES.length);
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const toggleFeature = (feat: string) => {
    setSelectedFeatures(prev => 
      prev.includes(feat) ? prev.filter(f => f !== feat) : [...prev, feat]
    );
  };

  const handleEstimateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setLoadingMsgIdx(0);

    try {
      const response = await fetch('/api/estimate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectType,
          platform,
          urgency,
          features: selectedFeatures,
          description
        })
      });

      const data = await response.json();
      if (data.success && data.proposal) {
        setProposal(data.proposal);
        setStep(4); // Proposal result view
      } else {
        throw new Error(data.error || 'No se pudo obtener la estimación.');
      }
    } catch (err: any) {
      console.error(err);
      setError('Hubo un error al procesar la propuesta. Por favor intente de nuevo en unos instantes.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setStep(1);
    setProjectType('Web App Dashboard');
    setPlatform('web');
    setUrgency('standard');
    setDescription('');
    setSelectedFeatures([]);
    setProposal(null);
    setError(null);
    setContactSubmitted(false);
    setClientName('');
    setClientEmail('');
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientEmail) return;
    setContactSubmitted(true);
  };

  return (
    <div className="w-full bg-[#1c1b1b] border border-[#474551] rounded-xl p-6 md:p-10 shadow-xl relative overflow-hidden animate-in fade-in duration-300">
      
      {/* Absolute high-tech ambient glows */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#c5c0ff]/5 blur-[80px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-60 h-60 bg-[#77d3ed]/5 blur-[60px] rounded-full pointer-events-none"></div>

      {loading ? (
        /* Loader view with active corporate prompts */
        <div className="flex flex-col items-center justify-center py-20 text-center select-none">
          <div className="relative w-24 h-24 mb-6">
            <div className="absolute inset-0 rounded-full border-4 border-[#474551] opacity-20"></div>
            <div className="absolute inset-0 rounded-full border-4 border-t-[#c5c0ff] border-r-[#77d3ed] animate-spin"></div>
            <Cpu className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#77d3ed]" size={32} />
          </div>
          <h3 className="font-headline text-lg font-bold text-[#e5e2e1] mb-2 animate-pulse">
            Sistemas EP Core Engine Activo
          </h3>
          <p className="font-mono text-xs text-[#77d3ed] uppercase tracking-widest h-8 flex items-center justify-center max-w-lg px-4">
            {LOADING_MESSAGES[loadingMsgIdx]}
          </p>
          <div className="w-48 bg-[#131313] h-1.5 rounded-full mt-4 overflow-hidden border border-[#474551]/30">
            <div className="bg-gradient-to-r from-[#c5c0ff] to-[#77d3ed] h-full rounded-full animate-pulse" style={{width: '75%'}}></div>
          </div>
        </div>
      ) : step === 4 && proposal ? (
        /* PROPOSAL RESULT SCREEN */
        <div className="space-y-8">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#474551]/40">
            <div>
              <span className="text-[10px] font-mono text-[#77d3ed] bg-[#77d3ed]/10 px-2.5 py-1 rounded-full uppercase tracking-wider border border-[#77d3ed]/20">
                Propuesta de Presupuesto Generada
              </span>
              <h3 className="font-headline text-2xl font-bold text-[#e5e2e1] mt-2">
                Especificaciones para: <span className="text-[#c5c0ff]">{projectType}</span>
              </h3>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={() => window.print()}
                className="flex items-center gap-2 border border-[#474551] text-[#c8c4d3] hover:text-white px-4 py-2 rounded text-xs transition-all active:scale-95"
              >
                <Printer size={15} /> Imprimir / PDF
              </button>
              <button 
                onClick={handleReset}
                className="flex items-center gap-2 bg-[#4b4495]/20 text-[#c5c0ff] border border-[#c5c0ff]/35 hover:bg-[#c5c0ff] hover:text-[#2c2374] px-4 py-2 rounded text-xs font-semibold transition-all duration-300 active:scale-95"
              >
                <RotateCcw size={15} /> Nueva Cotización
              </button>
            </div>
          </div>

          {/* Quick Metrics Panels */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-[#131313] p-5 rounded-lg border border-[#474551]/40 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#c5c0ff]/10 text-[#c5c0ff] flex items-center justify-center shrink-0">
                <Calculator size={22} />
              </div>
              <div>
                <span className="text-[10px] font-mono text-[#c8c4d3] uppercase block">Presupuesto Estimado</span>
                <span className="text-xl md:text-2xl font-bold text-[#77d3ed]">
                  ${proposal.estimatedPriceMin.toLocaleString()} - ${proposal.estimatedPriceMax.toLocaleString()}
                </span>
                <span className="text-[10px] text-[#c8c4d3]/70 font-mono block">Rango en USD base</span>
              </div>
            </div>

            <div className="bg-[#131313] p-5 rounded-lg border border-[#474551]/40 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#77d3ed]/10 text-[#77d3ed] flex items-center justify-center shrink-0">
                <Clock size={22} />
              </div>
              <div>
                <span className="text-[10px] font-mono text-[#c8c4d3] uppercase block">Duración del Proyecto</span>
                <span className="text-xl md:text-2xl font-bold text-white">
                  {proposal.estimatedDurationWeeks} {proposal.estimatedDurationWeeks === 1 ? 'Semana' : 'Semanas'}
                </span>
                <span className="text-[10px] text-[#c8c4d3]/70 font-mono block">Garantía y soporte post-entrega</span>
              </div>
            </div>

            <div className="bg-[#131313] p-5 rounded-lg border border-[#474551]/40 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#ffdada]/10 text-[#ffb3b6] flex items-center justify-center shrink-0">
                <Layers size={22} />
              </div>
              <div>
                <span className="text-[10px] font-mono text-[#c8c4d3] uppercase block">Horas de Ingeniería</span>
                <span className="text-xl md:text-2xl font-bold text-[#ffb3b6]">
                  {proposal.estimatedHours} horas
                </span>
                <span className="text-[10px] text-[#c8c4d3]/70 font-mono block">QA & Despliegue DevOps incluido</span>
              </div>
            </div>
          </div>

          {/* Technical Architecture Suggestion */}
          <div className="bg-[#131313]/50 p-6 md:p-8 rounded-lg border border-[#474551]/30 space-y-4">
            <h4 className="font-headline text-lg font-bold text-[#e5e2e1] flex items-center gap-2">
              <Sparkles size={18} className="text-[#c5c0ff]" /> Recomendación del Arquitecto Cloud
            </h4>
            <p className="text-sm text-[#c8c4d3] leading-relaxed">
              {proposal.architectureRecommendation}
            </p>
          </div>

          {/* Recomended Tech Stack Details */}
          <div className="space-y-4">
            <h4 className="font-headline text-base font-bold text-[#e5e2e1] flex items-center gap-2">
              <Server size={18} className="text-[#77d3ed]" /> Stack Tecnológico Propuesto
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-[#131313] p-4 rounded border border-[#474551]/30">
                <span className="text-[10px] font-mono text-[#77d3ed] uppercase block">Frontend / Vista</span>
                <span className="text-sm font-bold text-white block mt-1">{proposal.suggestedStack.frontend}</span>
              </div>
              <div className="bg-[#131313] p-4 rounded border border-[#474551]/30">
                <span className="text-[10px] font-mono text-[#c5c0ff] uppercase block">Backend / APIs</span>
                <span className="text-sm font-bold text-white block mt-1">{proposal.suggestedStack.backend}</span>
              </div>
              <div className="bg-[#131313] p-4 rounded border border-[#474551]/30">
                <span className="text-[10px] font-mono text-[#ffb3b6] uppercase block">Base de Datos</span>
                <span className="text-sm font-bold text-white block mt-1">{proposal.suggestedStack.database}</span>
              </div>
              <div className="bg-[#131313] p-4 rounded border border-[#474551]/30">
                <span className="text-[10px] font-mono text-[#e5e2e1]/70 uppercase block">Cloud / Servidores</span>
                <span className="text-sm font-bold text-white block mt-1">{proposal.suggestedStack.cloud}</span>
              </div>
            </div>
            <p className="text-xs text-[#c8c4d3] italic bg-[#131313]/30 p-3 rounded border border-[#474551]/20 leading-relaxed">
              <strong className="text-white text-xs">Justificación del Stack:</strong> {proposal.suggestedStack.rationale}
            </p>
          </div>

          {/* Proposal Roadmap and Milestones */}
          <div className="space-y-4">
            <h4 className="font-headline text-base font-bold text-[#e5e2e1] flex items-center gap-2">
              <FileCheck size={18} className="text-[#ffb3b6]" /> Fases de Implementación Sugeridas
            </h4>
            <div className="space-y-3">
              {proposal.milestones.map((milestone, idx) => (
                <div key={idx} className="bg-[#131313] p-5 rounded-lg border border-[#474551]/30 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono text-[#77d3ed] uppercase">Hito 0{idx + 1}</span>
                    <h5 className="font-headline text-sm font-bold text-white">{milestone.phase}</h5>
                    <ul className="list-disc list-inside space-y-1 text-xs text-[#c8c4d3]">
                      {milestone.deliverables.map((item, dIdx) => (
                        <li key={dIdx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="sm:text-right shrink-0">
                    <span className="inline-block bg-[#474551]/30 text-[#e5e2e1] border border-[#474551] text-xs font-mono px-3 py-1 rounded">
                      Semana {idx === 0 ? `1 - ${milestone.durationWeeks}` : `${idx * 2 + 1} - ${idx * 2 + milestone.durationWeeks}`}
                    </span>
                    <span className="block text-[10px] text-[#c8c4d3] font-mono mt-1">({milestone.durationWeeks} {milestone.durationWeeks === 1 ? 'semana' : 'semanas'})</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Security details section */}
          <div className="bg-[#131313]/30 p-5 rounded border border-[#474551]/30 flex items-start gap-4">
            <div className="text-[#77d3ed] p-2 bg-[#77d3ed]/5 rounded-lg shrink-0">
              <ShieldCheck size={20} />
            </div>
            <div>
              <h5 className="text-sm font-semibold text-white">Auditoría de Seguridad y Cifrado</h5>
              <p className="text-xs text-[#c8c4d3] leading-relaxed mt-1">
                {proposal.securityAndScalability}
              </p>
            </div>
          </div>

          {/* Action form to transform quote to request */}
          <div className="bg-[#131313] p-6 rounded-lg border border-[#474551]/60">
            {contactSubmitted ? (
              <div className="flex flex-col items-center justify-center text-center py-6">
                <div className="w-12 h-12 bg-[#77d3ed]/10 text-[#77d3ed] border border-[#77d3ed]/20 rounded-full flex items-center justify-center mb-4">
                  <Check size={24} />
                </div>
                <h4 className="font-headline text-base font-bold text-[#e5e2e1]">¡Solicitud Recibida con Éxito!</h4>
                <p className="text-xs text-[#c8c4d3] max-w-sm mx-auto mt-2">
                  Un arquitecto especialista de Sistemas EP se contactará con usted en menos de 2 horas hábiles para coordinar el kickoff técnico y ajustar los parámetros.
                </p>
                <button 
                  onClick={() => setContactSubmitted(false)}
                  className="mt-4 text-xs font-mono text-[#c5c0ff] hover:underline"
                >
                  Modificar datos de contacto
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <Mail size={16} className="text-[#c5c0ff]" />
                  <h4 className="font-headline text-sm font-bold text-white">¿Desea avanzar con esta cotización?</h4>
                </div>
                <p className="text-xs text-[#c8c4d3] max-w-2xl leading-relaxed">
                  Ingrese su nombre y dirección de correo. Adjuntaremos esta propuesta arquitectónica generada por IA y un consultor líder le presentará una demo de viabilidad sin costo alguno.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div>
                    <input 
                      type="text" 
                      required
                      placeholder="Su nombre de contacto" 
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full bg-[#1c1b1b] border border-[#474551]/80 hover:border-[#c5c0ff] focus:border-[#77d3ed] text-white rounded px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-[#77d3ed] transition-colors"
                    />
                  </div>
                  <div>
                    <input 
                      type="email" 
                      required
                      placeholder="ejemplo@empresa.com" 
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      className="w-full bg-[#1c1b1b] border border-[#474551]/80 hover:border-[#c5c0ff] focus:border-[#77d3ed] text-white rounded px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-[#77d3ed] transition-colors"
                    />
                  </div>
                </div>
                <div className="text-right pt-2 border-t border-[#474551]/30">
                  <button 
                    type="submit"
                    className="bg-[#c5c0ff] text-[#2c2374] font-semibold text-xs px-6 py-2.5 rounded hover:bg-white transition-all active:scale-95"
                  >
                    Confirmar reunión de Kickoff &rarr;
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>
      ) : (
        /* WIZARD FLOW SCREEN steps 1 to 3 */
        <form onSubmit={handleEstimateSubmit} className="space-y-8">
          
          {/* Header & Steps tracker */}
          <div className="flex justify-between items-center pb-6 border-b border-[#474551]/40">
            <div>
              <h3 className="font-headline text-2xl font-bold text-white flex items-center gap-2.5">
                <Calculator className="text-[#c5c0ff]" size={26} /> Estimador de Proyectos
              </h3>
              <p className="text-xs text-[#c8c4d3] mt-1">
                Configure los requerimientos iniciales de su plan técnico para calcular costos.
              </p>
            </div>
            <div className="text-right font-mono text-xs">
              <span className="text-[#c5c0ff] font-bold">Paso {step}</span> de 3
              <div className="w-16 bg-[#131313] h-1 rounded-full mt-1.5 overflow-hidden">
                <div className="bg-[#77d3ed] h-full transition-all duration-300" style={{width: `${(step/3)*100}%`}}></div>
              </div>
            </div>
          </div>

          {error && (
            <div className="bg-red-950/40 border border-red-500/30 text-red-100 p-4 rounded text-xs">
              {error}
            </div>
          )}

          {step === 1 ? (
            /* STEP 1: Core metadata and type selection */
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-mono text-[#c5c0ff] uppercase tracking-wide">
                  Tipo de Software Requerido
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {[
                    'E-commerce Custom',
                    'FinTech / Payment Core',
                    'Web App Dashboard',
                    'Mobile App iOS/Android',
                    'Plataforma SaaS',
                    'Custom CRM/ERP',
                    'Otro'
                  ].map((value) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setProjectType(value)}
                      className={`text-left p-4 rounded border text-xs transition-all duration-200 focus:outline-none ${
                        projectType === value 
                          ? 'bg-[#c5c0ff]/10 border-[#c5c0ff] text-white font-medium shadow-md shadow-[#c5c0ff]/5' 
                          : 'bg-[#131313] border-[#474551]/70 text-[#c8c4d3] hover:border-[#c5c0ff]/50'
                      }`}
                    >
                      {value}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                <div className="space-y-2">
                  <label className="text-xs font-mono text-[#c5c0ff] uppercase tracking-wide">
                    Canal o Plataforma Objetivo
                  </label>
                  <select
                    value={platform}
                    onChange={(e) => setPlatform(e.target.value as any)}
                    className="w-full bg-[#131313] border border-[#474551] rounded text-[#e5e2e1] px-3 py-2 text-xs focus:outline-none focus:border-[#77d3ed] focus:ring-1 focus:ring-[#77d3ed] transition-colors"
                  >
                    <option value="web">Solo Plataforma Web (Desktop y Adaptive)</option>
                    <option value="mobile">Solo Aplicación Móvil (iOS & Android nativo)</option>
                    <option value="both">Híbrido Omnicanal (Web + Apps Móviles)</option>
                    <option value="consulting">Asesoría / Consultoría Estratégica TI</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono text-[#c5c0ff] uppercase tracking-wide">
                    Urgencia del Proyecto
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { value: 'flexible', label: 'Flexible', desc: 'Rango controlado' },
                      { value: 'standard', label: 'Estándar', desc: 'Plan normal' },
                      { value: 'urgent', label: 'Urgente', desc: 'Entrega veloz' }
                    ].map((item) => (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => setUrgency(item.value as any)}
                        className={`p-3 rounded border text-center transition-all ${
                          urgency === item.value
                            ? 'bg-[#77d3ed]/10 border-[#77d3ed] text-white'
                            : 'bg-[#131313] border-[#474551]/70 text-[#c8c4d3]'
                        }`}
                      >
                        <span className="block text-xs font-bold">{item.label}</span>
                        <span className="block text-[8px] opacity-60 font-mono">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : step === 2 ? (
            /* STEP 2: Feature selection checkmarks */
            <div className="space-y-4">
              <label className="text-xs font-mono text-[#c5c0ff] uppercase tracking-wide block">
                Seleccione las Funcionalidades Clave Sugeridas
              </label>
              <p className="text-xs text-[#c8c4d3] leading-relaxed mb-4">
                ¿Qué módulos debe integrar la solución arquitectónica? Puede marcar múltiples opciones para realizar un cálculo más detallado.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pb-4">
                {FEATURE_OPTIONS.map((feat) => (
                  <button
                    key={feat}
                    type="button"
                    onClick={() => toggleFeature(feat)}
                    className={`text-left p-4 rounded border text-xs flex items-center justify-between transition-all ${
                      selectedFeatures.includes(feat)
                        ? 'bg-[#77d3ed]/10 border-[#77d3ed] text-white font-medium'
                        : 'bg-[#131313] border-[#474551]/70 text-[#c8c4d3] hover:border-[#474551]'
                    }`}
                  >
                    <span>{feat}</span>
                    <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ml-2 ${
                      selectedFeatures.includes(feat) 
                        ? 'bg-[#77d3ed] border-[#77d3ed] text-[#003641]' 
                        : 'border-[#474551]'
                    }`}>
                      {selectedFeatures.includes(feat) && <Check size={12} />}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* STEP 3: Description in natural language and submission */
            <div className="space-y-4">
              <label className="text-xs font-mono text-[#c5c0ff] uppercase tracking-wide block">
                Describa brevemente la idea de su proyecto (Opcional)
              </label>
              <textarea
                placeholder="Ejemplo: Necesitamos una aplicación web de gestión logística privada para registrar envíos con un lector móvil de código de barra, que debe sincronizarse en tiempo real con un backend centralizado..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={5}
                className="w-full bg-[#131313] border border-[#474551] rounded text-[#e5e2e1] p-4 text-xs focus:outline-none focus:border-[#77d3ed] focus:ring-1 focus:ring-[#77d3ed] transition-colors resize-y leading-relaxed"
              ></textarea>
              <p className="text-[10px] text-[#c8c4d3] leading-relaxed">
                * El estimador procesará esta descripción utilizando un modelo de Inteligencia Artificial para sugerir la persistencia óptima y la infraestructura de nube que justifique de mejor manera el plazo.
              </p>
            </div>
          )}

          {/* Navigation Controls inside wizard */}
          <div className="flex justify-between items-center pt-8 border-t border-[#474551]/30">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="flex items-center gap-1.5 text-xs text-[#c8c4d3] hover:text-white transition-colors py-2 px-4 border border-[#474551] rounded focus:outline-none"
              >
                <ChevronLeft size={16} /> Atrás
              </button>
            ) : (
              <div></div>
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={() => setStep(step + 1)}
                className="flex items-center gap-1.5 text-xs bg-[#c5c0ff] text-[#2c2374] font-semibold py-2 px-5 rounded hover:bg-white transition-all focus:outline-none"
              >
                Siguiente <ChevronRight size={16} />
              </button>
            ) : (
              <button
                type="submit"
                className="flex items-center gap-2 text-xs bg-gradient-to-r from-[#c5c0ff] to-[#77d3ed] text-[#2c2374] font-bold py-2.5 px-6 rounded hover:scale-[1.02] active:scale-95 transition-all shadow-md focus:outline-none"
              >
                <Wand2 size={16} /> Generar Presupuesto con IA
              </button>
            )}
          </div>

        </form>
      )}

    </div>
  );
}
