import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    // Required
    title: z.string(),
    description: z.string(),
    publishedDate: z.string(),
    category: z.enum([
      'Verifactu',
      'Presupuestos',
      'Gestión',
      'Marketplace'
    ]),
    
    // Optional
    updatedDate: z.string().optional(),
    author: z.string().default('SPUN'),
    tags: z.array(z.string()).optional(),
    ogImage: z.string().optional(),
    readingTime: z.number().optional(),
    draft: z.boolean().default(false),
    
    // SEO
    canonical: z.string().optional(),
    noindex: z.boolean().default(false),
    
    // FAQ Schema (para generar JSON-LD automáticamente)
    // Formato: [{ question: "¿Pregunta?", answer: "Respuesta" }]
    faq: z.array(z.object({
      question: z.string(),
      answer: z.string()
    })).optional(),
    
    // Internal linking
    relatedPosts: z.array(z.string()).optional(),
  }),
});

export const collections = { blog };
