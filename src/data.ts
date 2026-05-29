import { Service, SuccessStory } from './types';

export const SERVICES_DATA: Service[] = [
  {
    id: 'web',
    title: 'Desarrollo Web',
    description: 'Creamos plataformas web robustas, escalables y optimizadas para brindar la mejor experiencia de usuario en cualquier dispositivo.',
    icon: 'Globe',
    detailedDescription: 'Nuestro servicio de desarrollo de software web cubre desde aplicaciones empresariales internas de alta complejidad, portales e-commerce globales con integraciones ERP, hasta SPAs de alta performance. Aplicamos prácticas de diseño moderno, Tailwind CSS, frameworks SPA avanzados y APIs optimizadas.',
    technologies: ['React', 'Next.js', 'Node.js', 'TypeScript', 'TailwindCSS', 'GraphQL']
  },
  {
    id: 'mobile',
    title: 'App Móviles',
    description: 'Diseñamos y desarrollamos aplicaciones móviles nativas e híbridas que conectan a tu marca con tus clientes de forma directa.',
    icon: 'Smartphone',
    detailedDescription: 'Creamos apps móviles elegantes con foco en rendimiento fluido y accesibilidad móvil offline. Desarrollamos soluciones nativas en Kotlin/Swift e híbridas robustas con React Native y Flutter, garantizando transiciones perfectas y sincronización de datos en tiempo real.',
    technologies: ['React Native', 'Flutter', 'Kotlin', 'Swift', 'iOS & Android', 'Firebase']
  },
  {
    id: 'consulting',
    title: 'Consultoría TI',
    description: 'Asesoramiento estratégico para optimizar tus procesos tecnológicos, infraestructura y seguridad de la información empresarial.',
    icon: 'Lightbulb',
    detailedDescription: 'Ayudamos a las empresas a planificar su infraestructura moderna migrando a la nube, optimizando costos, implementando metodologías DevOps, reforzando la ciberseguridad corporativa e incorporando Inteligencia Artificial generativa útil en flujos de operación.',
    technologies: ['Cloud Architecture', 'DevOps & CI/CD', 'Security Audits', 'Cloud Cost Optimization', 'AI Consulting']
  }
];

export const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: 'paysphere',
    category: 'FINTECH',
    title: 'Seguridad Bancaria 2.0',
    quote: 'Implementación de biometría y encriptación de grado militar para más de 1M de usuarios concurrentes.',
    client: 'Banco Continental',
    icon: 'Shield',
    clientIcon: 'UserCheck',
    stats: 'Cifrado Militar | 1M+ Usuarios Concurrentes'
  },
  {
    id: 'modaviva',
    category: 'RETAIL & E-COMMERCE',
    title: 'Omnicanalidad Global',
    quote: 'Reducción del 40% en tiempos de carga y aumento del 25% en conversión mediante arquitectura serverless.',
    client: 'ModaViva S.A.',
    icon: 'Zap',
    clientIcon: 'TrendingUp',
    stats: '-40% Tiempos de Carga | +25% Conversión'
  },
  {
    id: 'saludconecta',
    category: 'INDUSTRIAL IOT',
    title: 'Smart Factory AI',
    quote: 'Optimización de cadena de suministro mediante modelos predictivos de inteligencia artificial en tiempo real.',
    client: 'LogisTech España',
    icon: 'Cpu',
    clientIcon: 'Settings',
    stats: 'Optimización predictiva | IA tiempo real'
  }
];

export const TEAM_MEMBERS = [
  {
    name: 'Elena Pérez',
    role: 'CEO & Directora de Tecnología',
    bio: 'Más de 15 años liderando proyectos de transformación digital y soluciones de arquitectura distribuida a gran escala.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300&h=300'
  },
  {
    name: 'Carlos Mendoza',
    role: 'Head of Software Engineering',
    bio: 'Especialista en desarrollo cloud-native y automatización. Apasionado por la optimización de código e interfaces reactivas.',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=300&h=300'
  },
  {
    name: 'Sofía Valenzuela',
    role: 'Lead UI/UX Designer',
    bio: 'Enfocada en crear sistemas de diseño accesibles, limpios y con interacciones fluidas que elevan la experiencia corporativa.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=300&h=300'
  }
];
