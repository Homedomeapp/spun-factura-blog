#!/usr/bin/env node

/**
 * Script para crear nuevos posts de blog
 * Uso: npm run new-post
 * 
 * Crea un archivo MDX con el frontmatter básico listo para editar.
 */

import fs from 'fs';
import path from 'path';
import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const question = (prompt) => new Promise((resolve) => rl.question(prompt, resolve));

const slugify = (text) => {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Remove accents
    .replace(/[^a-z0-9]+/g, '-')     // Replace non-alphanumeric with hyphens
    .replace(/^-+|-+$/g, '');         // Remove leading/trailing hyphens
};

const categories = ['Verifactu', 'Presupuestos', 'Gestión', 'Marketplace'];

async function main() {
  console.log('\n📝 Crear nuevo post de blog para SPUN Factura\n');
  
  // Get title
  const title = await question('Título del artículo: ');
  if (!title.trim()) {
    console.log('❌ El título es obligatorio');
    process.exit(1);
  }
  
  // Get description
  const description = await question('Descripción (para SEO, ~155 caracteres): ');
  
  // Get category
  console.log('\nCategorías disponibles:');
  categories.forEach((cat, i) => console.log(`  ${i + 1}. ${cat}`));
  const catIndex = await question('Número de categoría: ');
  const category = categories[parseInt(catIndex) - 1] || 'Verifactu';
  
  // Get reading time estimate
  const readingTime = await question('Tiempo de lectura estimado (minutos, default 5): ');
  
  // Generate slug
  const slug = slugify(title);
  
  // Generate today's date
  const today = new Date().toISOString().split('T')[0];
  
  // Create frontmatter
  const frontmatter = `---
title: "${title}"
description: "${description}"
publishedDate: "${today}"
category: "${category}"
tags: []
readingTime: ${readingTime || 5}
draft: true
---

<!-- 
  INSTRUCCIONES:
  1. Escribe el contenido en Markdown
  2. Usa ## para H2 y ### para H3 (aparecerán en la tabla de contenidos)
  3. Añade enlaces internos a otros posts cuando sea relevante
  4. Cuando esté listo, cambia "draft: true" a "draft: false"
  5. Revisa el SEO: título <60 chars, descripción ~155 chars
-->

Escribe aquí la introducción del artículo...

## Primera sección

Contenido...

## Segunda sección

Contenido...

## Preguntas frecuentes

### ¿Pregunta 1?

Respuesta...

### ¿Pregunta 2?

Respuesta...

---

*[CTA final con enlace a SPUN Factura](/#form)*
`;

  // Write file
  const filePath = path.join(process.cwd(), 'src', 'content', 'blog', `${slug}.mdx`);
  
  if (fs.existsSync(filePath)) {
    console.log(`\n❌ Ya existe un archivo con ese slug: ${slug}.mdx`);
    process.exit(1);
  }
  
  fs.writeFileSync(filePath, frontmatter);
  
  console.log(`\n✅ Post creado: src/content/blog/${slug}.mdx`);
  console.log(`\n📋 Siguiente paso: edita el archivo y cuando esté listo, cambia "draft: true" a "draft: false"`);
  console.log(`\n🔗 URL final: /blog/${slug}\n`);
  
  rl.close();
}

main().catch(console.error);
