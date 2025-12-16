# SPUN Factura Blog

Sistema de blog SEO para SPUN Factura, construido con Astro + MDX.

## ⚠️ ADVERTENCIA: Contenido YMYL

Este blog trata temas de **dinero e impuestos** (Your Money Your Life). 

**Regla fundamental:** Cada afirmación normativa debe tener fuente oficial (AEAT/BOE). Si no puedes verificarlo, no lo publiques. Lee `PROMPTS-GUIDE.md` antes de escribir cualquier contenido.

---

## 🚀 Inicio rápido

### 1. Instalar dependencias
```bash
npm install
```

### 2. Desarrollo local
```bash
npm run dev
```
Abre http://localhost:4321 para ver el blog.

### 3. Desplegar en Vercel
```bash
npx vercel
```

---

## 📁 Estructura del proyecto

```
spun-factura-blog/
├── src/
│   ├── content/
│   │   └── blog/           ← Artículos (.mdx)
│   ├── components/         ← Componentes reutilizables
│   ├── layouts/            ← Plantillas (Base, BlogPost)
│   ├── pages/
│   │   ├── index.astro     ← Página principal
│   │   └── blog/
│   │       ├── index.astro ← Listado de posts
│   │       └── [slug].astro← Página de cada post
│   └── styles/
│       └── global.css      ← Estilos (Design System)
├── public/                 ← Archivos estáticos
├── scripts/
│   └── new-post.js         ← Script para crear posts
├── PROMPTS-GUIDE.md        ← ⚠️ LEER ANTES DE ESCRIBIR
└── astro.config.mjs
```

---

## ✍️ Crear un nuevo artículo

### Opción 1: Usar el script
```bash
npm run new-post
```

### Opción 2: Manual
Crea `.mdx` en `src/content/blog/` con este frontmatter:

```yaml
---
title: "Título del artículo"
description: "Descripción SEO (~155 caracteres)"
publishedDate: "2025-12-16"
updatedDate: "2025-12-16"
category: "Verifactu"
tags: ["tag1", "tag2"]
readingTime: 8
draft: true  # Cambiar a false cuando esté listo

# FAQ Schema (opcional, genera JSON-LD automático)
faq:
  - question: "¿Pregunta?"
    answer: "Respuesta verificada con fuente."
---
```

---

## ✅ Checklist OBLIGATORIO antes de publicar

### Verificación de datos
- [ ] Cada afirmación normativa tiene fuente oficial (AEAT/BOE)
- [ ] Fechas verificadas (¡los plazos cambian!)
- [ ] Distinguido entre Verifactu y factura electrónica B2B
- [ ] Mencionadas las dos modalidades (VERI*FACTU y No VERI*FACTU)
- [ ] Disclaimer "consulta con tu asesor" incluido
- [ ] Sección "Fuentes" al final con links funcionando

### SEO técnico
- [ ] Título < 60 caracteres, keyword al inicio
- [ ] Descripción ~155 caracteres
- [ ] H2s contienen keywords secundarias
- [ ] Mínimo 2 enlaces internos a otros posts
- [ ] draft: false (para que se publique)

---

## 🛡️ FAQ Schema automático

Si incluyes el campo `faq` en el frontmatter, el sistema genera automáticamente el JSON-LD de FAQPage:

```yaml
faq:
  - question: "¿Verifactu es lo mismo que factura electrónica?"
    answer: "No. Son normativas distintas. Verifactu (RD 1007/2023) regula sistemas de facturación. La factura electrónica B2B tiene su propia regulación."
```

Esto aparecerá en los resultados de Google como "Preguntas frecuentes".

---

## 📚 Documentación importante

1. **`PROMPTS-GUIDE.md`** - Guía completa con:
   - Guardarraíles anti-errores
   - Fuentes oficiales bookmarkeadas
   - Diferencias clave (Verifactu vs factura electrónica)
   - Prompts para generar contenido con IA
   - Calendario editorial realista

2. **Fuentes oficiales clave:**
   - [AEAT - Sistemas informáticos de facturación](https://sede.agenciatributaria.gob.es/Sede/iva/sistemas-informaticos-facturacion-verifactu.html)
   - [BOE - RD 1007/2023](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2023-24840)
   - [AEAT - IVA en obras](https://sede.agenciatributaria.gob.es/Sede/iva/iva-operaciones-inmobiliarias/que-tipo-se-aplica-obras-viviendas.html)

---

## 🔄 Workflow semanal (1h)

### Semana A: Publicar
- 10 min: elegir keyword
- 20 min: IA hace outline + borrador **CON FUENTES**
- 20 min: verificar datos legales + ejemplos
- 10 min: links internos + publicar

### Semana B: Optimizar
- 30 min: mejorar pilar existente
- 30 min: revisar métricas GSC

---

## 🚫 Errores comunes a evitar

1. **Confundir Verifactu con factura electrónica B2B** - Son normativas distintas
2. **Decir "en tiempo real"** - Hay dos modalidades, no todo es automático
3. **Publicar drafts** - Verificar que `draft: false` antes de desplegar
4. **OG images inexistentes** - No referenciar imágenes que no has subido
5. **Afirmar sin fuente** - En YMYL, esto destruye credibilidad

---

## 📊 Seguimiento

- Verificar Google Search Console después de 3-4 semanas
- Buscar queries con posición 8-30 (oportunidades de mejora)
- Actualizar artículos existentes antes de crear nuevos

---

*Última actualización: Diciembre 2025*
