---
hide:
  - navigation
---

# UD6 · Evaluación de calidad, principios de computación y extracción a gran escala

## Objetivos y criterios de evaluación

Esta unidad desarrolla el **[RA6](../../guia/resultados-aprendizaje/ra6.md)** (*Valora la calidad de los resultados obtenidos en la práctica con sistemas de aprendizaje automático integrando principios fundamentales de la computación.*, **16 %** del módulo) cubriendo `CE6a`–`CE6e`.

---

## 1. Principios de computación y valoración de calidad en ML

Valorar un sistema de aprendizaje automático en entornos reales exige integrar **principios fundamentales de la computación**:

- **Complejidad temporal y espacial:** algoritmos como `SVC` con kernel RBF crecen cuadráticamente con el número de muestras, mientras que `SGDClassifier`, `MiniBatchKMeans` o `HistGradientBoosting` escalan linealmente a millones de filas.
- **Gestión de memoria y paralelismo:** procesamiento por lotes (*out-of-core*), formatos columnares (`Parquet`), matrices dispersas y aceleración vectorizada/GPU.
- **Criterios de conveniencia:** equilibrio entre calidad predictiva, latencia de inferencia (p95/p99), interpretabilidad y coste operativo.

<iframe class="anatomy-embed" src="../../assets/ud06/principios-computacion-ml.html" loading="lazy"></iframe>

## 2. Aplicaciones inteligentes y extracción automática a gran escala

Integrar un modelo en una **aplicación informática inteligente** requiere empaquetar preprocesamiento y predicción en un servicio desacoplado (por ejemplo, REST con validación de esquemas), añadir pruebas automatizadas de calidad y diseñar procesos de **extracción automática de información** (`HashingVectorizer`, aprendizaje incremental `partial_fit`, minería de tópicos) capaces de operar sobre grandes volúmenes de datos sin agotar la memoria del sistema.

<iframe class="anatomy-embed" src="../../assets/ud06/extraccion-masiva-evaluacion.html" loading="lazy"></iframe>

---

## Actividades y recursos de la unidad

- **Boletín práctico:** [Boletín UD6](../../ejercicios/ud06.md)
  - [Ejercicio 1 · Extracción automática incremental sobre flujo de documentos](../../ejercicios/ud06.md#ex1-extraccion-incremental-escala) (`CE6a`, `CE6b`, `CE6c`, `CE6e`)
  - [Ejercicio 2 · Diseño de aplicación inteligente con evaluación multicriterio](../../ejercicios/ud06.md#ex2-app-inteligente-evaluacion-calidad) (`CE6a`, `CE6b`, `CE6c`, `CE6d`)
- **Manual complementario:** [Pipelines reproducibles en scikit-learn sin data leakage](../../recursos/manuales/pipelines-sklearn-validacion.md)
- **Vídeo recomendado:** [UD6 · Evaluación de calidad, principios de computación y extracción a gran escala](../../recursos/videos.md#ud06-video)
