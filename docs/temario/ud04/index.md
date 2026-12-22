---
hide:
  - navigation
---

# UD4 · Aprendizaje no supervisado: clustering, reducción dimensional y anomalías

## Objetivos y criterios de evaluación

Esta unidad desarrolla el **[RA4](../../guia/resultados-aprendizaje/ra4.md)** (*Aplica técnicas de aprendizaje no supervisado relacionándolas con los tipos de problemas que tratan de resolver.*, **17 %** del módulo) cubriendo `CE4a`–`CE4d`.

---

## 1. Problemas y técnicas de aprendizaje no supervisado

Cuando no disponemos de variable objetivo etiquetada, el **aprendizaje no supervisado** descubre estructura latente en los datos para resolver tres familias de problemas:

1. **Clustering (agrupamiento):** `K-Means` (clústeres convexos y escalables), `DBSCAN`/`HDBSCAN` (formas arbitrarias y detección de ruido) y clustering jerárquico aglomerativo.
2. **Reducción de dimensionalidad:** `PCA` (proyección lineal ortogonal conservando varianza) y técnicas no lineales como `t-SNE` o `UMAP` para visualización.
3. **Detección de anomalías:** `Isolation Forest` y `Local Outlier Factor` para identificar comportamientos inusuales (fraude, fallos de sensores o intrusiones).

<iframe class="anatomy-embed" src="../../assets/ud04/clustering-reduccion-anomalias.html" loading="lazy"></iframe>

## 2. Optimización y validación en datos de prueba

Al no existir etiquetas de verdad terreno, los modelos no supervisados se optimizan combinando métricas intrínsecas (**Silhouette**, **Davies-Bouldin**, **Calinski-Harabasz**, método del codo), evaluación de **estabilidad** sobre conjuntos *holdout* y **perfilado interpretable** de cada segmento junto con expertos del dominio.

<iframe class="anatomy-embed" src="../../assets/ud04/validacion-optimizacion-nosup.html" loading="lazy"></iframe>

---

## Actividades y recursos de la unidad

- **Boletín práctico:** [Boletín UD4](../../ejercicios/ud04.md)
  - [Ejercicio 1 · Segmentación con K-Means y DBSCAN + validación en test](../../ejercicios/ud04.md#ex1-clustering-comparativa-optimizacion) (`CE4a`, `CE4b`, `CE4c`, `CE4d`)
  - [Ejercicio 2 · Compresión con PCA y detección de anomalías con Isolation Forest](../../ejercicios/ud04.md#ex2-pca-isolation-forest) (`CE4a`, `CE4b`, `CE4c`, `CE4d`)
- **Manual complementario:** [Pipelines reproducibles en scikit-learn sin data leakage](../../recursos/manuales/pipelines-sklearn-validacion.md)
- **Vídeo recomendado:** [UD4 · Aprendizaje no supervisado: clustering, reducción dimensional y anomalías](../../recursos/videos.md#ud04-video)
