import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Helper function to lazily initialize or use structural mock fallbacks
async function generateProposalAI(
  projectType: string,
  platform: string,
  urgency: string,
  features: string[],
  description: string
) {
  const apiKey = process.env.GEMINI_API_KEY;
  const isMock = !apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "";

  if (isMock) {
    console.log("No GEMINI_API_KEY found, returning standard structured response.");
    // Simulate smart estimation based on inputs
    const baseHourRate = 45;
    let baseHours = 80;
    if (platform === 'both') baseHours = 180;
    if (platform === 'mobile') baseHours = 120;
    
    // Feature adjustment
    baseHours += features.length * 20;
    if (urgency === 'urgent') baseHours = Math.round(baseHours * 0.85); // faster, compressed hours
    if (urgency === 'flexible') baseHours = Math.round(baseHours * 1.15); // more padding

    const estimatedDurationWeeks = Math.max(2, Math.round(baseHours / 30));
    const estimatedPriceMin = baseHours * baseHourRate;
    const estimatedPriceMax = Math.round(estimatedPriceMin * 1.35);

    // Mock realistic technology recommendations
    let frontend = "React with Tailwind CSS & TypeScript";
    let backend = "Node.js (Express) with REST APIs";
    let database = "PostgreSQL (Prisma ORM)";
    let cloud = "AWS ECS (Fargate) & CloudFront CDN";

    if (platform === 'mobile') {
      frontend = "React Native (Expo) & TypeScript";
      backend = "Firebase NestJS API Route Pro";
      database = "Firestore + MongoDB";
      cloud = "Google Cloud Run & CDN";
    }

    return {
      estimatedHours: baseHours,
      estimatedPriceMin,
      estimatedPriceMax,
      estimatedDurationWeeks,
      suggestedStack: {
        frontend,
        backend,
        database,
        cloud,
        rationale: `Recomendamos un stack moderno basado en ${frontend} y ${backend} para mitigar riesgos de escalamiento, permitiendo el despliegue rápido solicitado para un proyecto de tipo "${projectType}".`
      },
      milestones: [
        {
          phase: "Descubrimiento y Diseño UX/UI",
          durationWeeks: Math.max(1, Math.round(estimatedDurationWeeks * 0.2)),
          deliverables: ["Prototipos interactivos en Figma", "Arquitectura de información completa", "Diseño de base de datos conceptual"]
        },
        {
          phase: "Desarrollo del Core Backend y Frontend",
          durationWeeks: Math.max(1, Math.round(estimatedDurationWeeks * 0.5)),
          deliverables: ["Estructura base del proyecto", "APIs lógicas clave integradas", "Vistas adaptativas implementadas"]
        },
        {
          phase: "QA, Pruebas de Carga y Lanzamiento",
          durationWeeks: Math.max(1, Math.round(estimatedDurationWeeks * 0.3)),
          deliverables: ["Pruebas unitarias de flujo crítico", "Optimización SEO y rendimiento", "Despliegue a producción y handover administrativo"]
        }
      ],
      architectureRecommendation: `Para dar soporte a "${description || 'tu requerimiento estratégico'}", sugerimos una arquitectura monolítica modular en contenedores para reducir el mantenimiento inicial, con la capacidad de desacoplar módulos clave de backend en micro servicios cuando el tráfico mensual supere los 100K usuarios concurrentes.`,
      securityAndScalability: "Implementación de políticas CORS restrictivas, cifrado TLS en tránsito y reposo, WebSockets seguros (WSS) si corresponde, y autenticación por Tokens JWT utilizando contraseñas hasheadas en Argon2id."
    };
  }

  try {
    const ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

    const userPrompt = `
      Genera una propuesta técnica y cotización estimativa real para un cliente interesado en desarrollo de software con la empresa "Sistemas EP".
      Detalles del proyecto seleccionado de forma interactiva:
      - Tipo de Software: ${projectType}
      - Plataforma deseada: ${platform}
      - Nivel de Urgencia: ${urgency} (flexible = mayor tiempo/costo controlado, standard = tiempo normal, urgent = entrega veloz con presión de recursos)
      - Características sugeridas: ${features.join(', ') || 'General Base'}
      - Descripción personalizada especificada por el cliente: "${description || 'No especificada'}"
      
      Debes proveer una respuesta JSON estrictamente estructurada que recomiende una arquitectura, stack de tecnología, desglose de hitos de desarrollo (en semanas), estimación de horas justificadas, y rango de precio base justo en USD.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: "Eres el arquitecto jefe de soluciones y CTO de 'Sistemas EP', una prestigiosa consultora tecnológica española de software de alta calidad. Tu objetivo es proponer arquitecturas elegantes, realistas y estimaciones de costo justas enfocadas en la excelencia del código y modernidad.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: [
            "estimatedHours", 
            "estimatedPriceMin", 
            "estimatedPriceMax", 
            "estimatedDurationWeeks", 
            "suggestedStack", 
            "milestones", 
            "architectureRecommendation", 
            "securityAndScalability"
          ],
          properties: {
            estimatedHours: {
              type: Type.INTEGER,
              description: "Total aproximado de horas de ingeniería necesarias."
            },
            estimatedPriceMin: {
              type: Type.INTEGER,
              description: "Precio mínimo base estimado en dólares (USD)."
            },
            estimatedPriceMax: {
              type: Type.INTEGER,
              description: "Precio máximo estimado en dólares (USD)."
            },
            estimatedDurationWeeks: {
              type: Type.INTEGER,
              description: "Semanas totales aproximadas de planificación y desarrollo."
            },
            suggestedStack: {
              type: Type.OBJECT,
              required: ["frontend", "backend", "database", "cloud", "rationale"],
              properties: {
                frontend: { type: Type.STRING, description: "Framework y herramientas del lado cliente recomendadas." },
                backend: { type: Type.STRING, description: "Tecnología de backend recomendada." },
                database: { type: Type.STRING, description: "Motor de persistencia de datos." },
                cloud: { type: Type.STRING, description: "Solución de hosting e infraestructura cloud." },
                rationale: { type: Type.STRING, description: "Justificación de por qué este stack es ideal para su requerimiento." }
              }
            },
            milestones: {
              type: Type.ARRAY,
              description: "Fases secuenciales de desarrollo recomendadas.",
              items: {
                type: Type.OBJECT,
                required: ["phase", "durationWeeks", "deliverables"],
                properties: {
                  phase: { type: Type.STRING, description: "Nombre de la fase (ej: 'Descubrimiento y Planificación')." },
                  durationWeeks: { type: Type.INTEGER, description: "Semanas estimadas de duración de esta fase." },
                  deliverables: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "Lista de productos concretos entregables en esta fase."
                  }
                }
              }
            },
            architectureRecommendation: {
              type: Type.STRING,
              description: "Descripción de patrón arquitectónico (ej: Microservicios distribuidos, Serverless modular, etc.) de alta idoneidad."
            },
            securityAndScalability: {
              type: Type.STRING,
              description: "Recomendaciones específicas de seguridad y plan para escala de tráfico."
            }
          }
        }
      }
    });

    if (response && response.text) {
      return JSON.parse(response.text.trim());
    } else {
      throw new Error("No text response from Gemini API");
    }
  } catch (error) {
    console.error("Critical error using Gemini API:", error);
    // Fall back to rule-based fallback if anything crashes
    return {
      estimatedHours: 120,
      estimatedPriceMin: 5500,
      estimatedPriceMax: 8900,
      estimatedDurationWeeks: 6,
      suggestedStack: {
        frontend: "React with Tailwind CSS & TypeScript",
        backend: "Express Node.JS",
        database: "PostgreSQL with Prisma",
        cloud: "Google Cloud Run / AWS",
        rationale: "Stack robusto predeterminado debido a un inconveniente al procesar la solicitud con Inteligencia Artificial."
      },
      milestones: [
        {
          phase: "Análisis y Prototipado",
          durationWeeks: 2,
          deliverables: ["UX Wireframes", "Estrategia API"]
        },
        {
          phase: "Desarrollo Iterativo de Características",
          durationWeeks: 3,
          deliverables: ["Despliegues continuos", "Funciones integradas"]
        },
        {
          phase: "Cierre de Calidad y Traspaso",
          durationWeeks: 1,
          deliverables: ["Entrega del código fuente", "Documentación"]
        }
      ],
      architectureRecommendation: "Patrón modular MVC robusto con desacoplamiento asíncrono.",
      securityAndScalability: "Uso de OAuth corporativo, cifrado SSL completo y bases de datos con hosting autoescalable."
    };
  }
}

// REST route for interactive software quote estimator
app.post("/api/estimate", async (req, res) => {
  const { projectType, platform, urgency, features, description } = req.body;
  
  if (!projectType || !platform) {
    return res.status(400).json({ error: "Faltan datos obligatorios del proyecto: projectType o platform" });
  }

  const proposal = await generateProposalAI(
    projectType,
    platform,
    urgency || 'standard',
    features || [],
    description || ''
  );

  return res.json({ success: true, proposal });
});

// Vite Middleware for development mode vs Serving static production build
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    // Serves static compiled files
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Sistemas EP] Server booted internally on http://0.0.0.0:${PORT}`);
  });
}

startServer();
