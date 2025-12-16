# Guía de Contenido SEO - SPUN Factura

## ⚠️ REGLA #1: Este nicho es YMYL

YMYL = Your Money Your Life (dinero, impuestos, obligaciones legales).

Si publicas información imprecisa:
- No rankeas (Google penaliza contenido YMYL de baja calidad)
- Pierdes credibilidad con tu audiencia
- Puedes causar problemas reales a tus lectores

**Regla brutal:** En normativa, o clavas el dato con fuente oficial, o te callas. No hay término medio.

---

## 🛡️ Guardarraíles anti-errores

### 1. Fuente obligatoria por cada afirmación normativa

**Fuentes válidas:**
- AEAT (sede.agenciatributaria.gob.es)
- BOE (boe.es)
- Leyes y Reales Decretos citados textualmente

**Fuentes NO válidas como única referencia:**
- Artículos de medios generalistas
- Blogs de gestorías (pueden estar desactualizados)
- "He oído que..."

### 2. Palabras que disparan revisión manual

Si tu texto contiene estas palabras, **para y verifica**:

| Palabra/frase | Problema | Qué hacer |
|---------------|----------|-----------|
| "siempre" | Demasiado absoluto | Añadir "en general" o casos concretos |
| "nunca" | Demasiado absoluto | Especificar excepciones |
| "obligatorio" | ¿Para quién? ¿Desde cuándo? | Citar norma + fechas exactas |
| "en tiempo real" | Verifactu tiene dos modalidades | Especificar modalidad |
| "automáticamente" | ¿Qué sistema? ¿Siempre? | Detallar condiciones |
| "multa de X€" | ¿Qué ley? ¿Qué supuesto? | Citar artículo concreto |

### 3. Plantilla de verificación antes de publicar

```
□ ¿Cada afirmación normativa tiene fuente oficial?
□ ¿Las fechas son correctas y están verificadas?
□ ¿He distinguido entre Verifactu y factura electrónica B2B?
□ ¿He mencionado las dos modalidades (VERI*FACTU y No VERI*FACTU)?
□ ¿He incluido disclaimer de "consulta con tu asesor"?
□ ¿La sección de fuentes al final tiene links funcionando?
```

---

## 📚 Fuentes oficiales clave (bookmark esto)

### Verifactu / Sistemas informáticos de facturación
- [AEAT - Página principal SIF](https://sede.agenciatributaria.gob.es/Sede/iva/sistemas-informaticos-facturacion-verifactu.html)
- [AEAT - Cuestiones generales](https://sede.agenciatributaria.gob.es/Sede/iva/sistemas-informaticos-facturacion-verifactu/cuestiones-generales.html)
- [BOE - RD 1007/2023](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2023-24840)
- [AEAT - Ampliación plazos 2027](https://sede.agenciatributaria.gob.es/Sede/todas-noticias/2025/diciembre/3/ampliacion-plazo-adaptacion-sistemas-informaticos-facturacion.html)

### IVA en construcción
- [AEAT - Tipo IVA en obras de vivienda](https://sede.agenciatributaria.gob.es/Sede/iva/iva-operaciones-inmobiliarias/que-tipo-se-aplica-obras-viviendas.html)

### Facturas rectificativas
- [AEAT - Facturas rectificativas](https://sede.agenciatributaria.gob.es/Sede/iva/facturacion-registro/facturacion-iva/facturas-rectificativas.html)

### IRPF profesionales
- [Infoautónomos - Retenciones IRPF](https://www.infoautonomos.com/fiscalidad/retenciones-irpf-profesionales-autonomos/)

---

## ✅ Diferencias clave que NO puedes confundir

### Verifactu vs Factura electrónica B2B

| Concepto | Qué es | Normativa |
|----------|--------|-----------|
| **Verifactu / SIF** | Requisitos técnicos para sistemas de facturación | RD 1007/2023 |
| **Factura electrónica B2B** | Formato y obligación de emitir facturas electrónicas entre empresas | Ley Crea y Crece, pendiente desarrollo |

**Son cosas distintas.** La prensa las mezcla constantemente. Tú no.

### Las dos modalidades de SIF

| Modalidad | Envía a AEAT | QR | Leyenda "VERI*FACTU" |
|-----------|--------------|----|--------------------|
| VERI*FACTU | Sí | Sí | Sí (en su caso) |
| No VERI*FACTU | No (conserva registros) | Puede | No |

---

## 📝 Prompt base para artículos

```
Actúa como un redactor especializado en fiscalidad y sector construcción en España.

REGLAS CRÍTICAS:
1. Cada afirmación normativa DEBE tener fuente oficial (AEAT/BOE)
2. Distinguir SIEMPRE entre Verifactu/SIF y factura electrónica B2B
3. Mencionar las dos modalidades (VERI*FACTU y No VERI*FACTU) cuando hables de Verifactu
4. Incluir disclaimer "consulta con tu asesor fiscal" en temas complejos
5. Incluir sección "Fuentes" al final con links oficiales

TEMA: [insertar tema]
KEYWORD PRINCIPAL: [insertar keyword]
TIPO: [Pilar (1500-2000 palabras) / Satélite (800-1000 palabras)]

TONO Y ESTILO:
- Cercano pero profesional (tuteo, sin colegueo)
- PRECISO en datos legales (fechas, artículos, requisitos)
- Honesto: si no sabemos algo, lo decimos
- Vocabulario del sector: "presupuesto" no "quote", "autónomo" no "freelancer"

ESTRUCTURA OBLIGATORIA:
1. Disclaimer de actualización al inicio (fecha + cambios recientes si aplica)
2. Introducción clara (sin "En este artículo...")
3. Secciones con H2 que contengan keywords
4. Tablas para comparativas y datos
5. Blockquotes para citas de normativa
6. FAQ con preguntas reales (incluir en frontmatter para schema)
7. Sección "Fuentes" al final con links oficiales
8. CTA suave hacia SPUN Factura

NO HACER:
- Afirmar cosas sin fuente oficial
- Confundir Verifactu con factura electrónica
- Decir "en tiempo real" sin matizar las modalidades
- Prometer funciones que SPUN no tiene
- Usar cifras de multas sin citar artículo específico
```

---

## 📋 Estructura de frontmatter con FAQ

Para que el FAQ schema se genere automáticamente:

```yaml
---
title: "Título del artículo"
description: "Descripción SEO"
publishedDate: "2024-12-16"
updatedDate: "2024-12-16"
category: "Verifactu"
tags: ["tag1", "tag2"]
readingTime: 8
faq:
  - question: "¿Verifactu es lo mismo que factura electrónica?"
    answer: "No. Verifactu se refiere a los requisitos de sistemas informáticos de facturación (RD 1007/2023). La factura electrónica B2B tiene normativa propia."
  - question: "¿Cuándo es obligatorio?"
    answer: "Sociedades: 1 enero 2027. Autónomos: 1 julio 2027. Fuente: AEAT."
---
```

---

## 📆 Calendario realista (1h/semana)

### Estrategia: 2 pilares + 6-8 satélites en 3 meses

**Pilares (actualizables):**
1. "Verifactu en construcción: qué cambia y cómo cumplir" ✅ (hecho)
2. "IVA en reformas: cuándo es 10% y cuándo 21% (con checklist)"

**Satélites útiles:**
- "Factura rectificativa: cuándo toca y cómo hacerla bien"
- "IRPF en facturas a empresas: 15% vs 7%"
- "Presupuesto vs factura: qué validez tiene cada uno"
- "Anticipos en reformas: cómo facturarlos"
- "Subcontratas: cómo ordenar facturas y certificaciones"
- "Cómo preparar tu negocio para 2027"

### Semana A (publicar):
- 10 min: elegir keyword
- 20 min: IA hace outline + borrador CON FUENTES
- 20 min: verificar datos legales + ejemplos reales
- 10 min: links internos + publicar

### Semana B (optimizar):
- 30 min: mejorar pilar existente (añadir sección "Actualización 2025")
- 30 min: revisar métricas GSC (si hay datos)

---

## 🔧 Herramientas por trimestre

### Q1: Calculadora "¿IVA 10% o 21%?"
Inputs simples:
- Tipo de inmueble (vivienda / local)
- Antigüedad (>2 años / <2 años)
- Uso (habitual / actividad empresarial)
- % materiales aportados

Output: Tipo de IVA aplicable + explicación + link a fuente AEAT

### Q2: Checklist "10 puntos para Verifactu"
PDF descargable con:
- Requisitos del sistema
- Fechas clave
- Preguntas para tu proveedor de software
- Checklist de verificación

---

## ⚡ Quick wins desde GSC

Después de 3-4 semanas con contenido publicado:

1. Ve a Search Console → Rendimiento → Consultas
2. Filtra por impresiones > 50 y posición 8-30
3. Esas son tus oportunidades: **ya estás cerca de rankear**
4. Mejora esos artículos: títulos, contenido, FAQs

---

## 🔗 Distribución mínima (sin esto, escribes al vacío)

El contenido sin distribución = crecimiento lento.

**Acciones de bajo esfuerzo:**
- Compartir en LinkedIn personal cuando publicas
- Enviar a 3-5 gestorías/asesorías que conozcas
- Responder en foros/grupos de autónomos con link al artículo (si es relevante)

**Objetivo:** Conseguir 2-3 backlinks "naturales" de gremios, asesorías o proveedores del sector.

---

*Última actualización: Diciembre 2024*
