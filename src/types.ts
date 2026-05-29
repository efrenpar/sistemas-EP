export enum Section {
  Inicio = 'inicio',
  Servicios = 'servicios',
  Nosotros = 'nosotros',
  Contacto = 'contacto',
  Presupuesto = 'presupuesto'
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string; // lucide icon name
  detailedDescription?: string;
  technologies: string[];
}

export interface SuccessStory {
  id: string;
  category: string;
  title: string;
  quote: string;
  client: string;
  icon: string; // lucide icon name
  clientIcon: string; // lucide icon name
  stats: string;
}

export interface EstimateOptions {
  projectType: string;
  platform: 'web' | 'mobile' | 'both' | 'consulting';
  urgency: 'flexible' | 'standard' | 'urgent';
  features: string[];
  description: string;
}

export interface ProjectProposal {
  estimatedHours: number;
  estimatedPriceMin: number;
  estimatedPriceMax: number;
  estimatedDurationWeeks: number;
  suggestedStack: {
    frontend: string;
    backend: string;
    database: string;
    cloud: string;
    rationale: string;
  };
  milestones: {
    phase: string;
    durationWeeks: number;
    deliverables: string[];
  }[];
  architectureRecommendation: string;
  securityAndScalability: string;
}
