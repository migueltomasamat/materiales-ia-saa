---
hide:
  - navigation
---

# UD3 · Aprendizaje supervisado: entrenamiento, optimización y mitigación de riesgos

## Objetivos y criterios de evaluación

Esta unidad desarrolla el **[RA3](../../guia/resultados-aprendizaje/ra3.md)** (*Aplica algoritmos de aprendizaje supervisado, optimizando el resultado del modelo y minimizando los riesgos asociados.*, **17 %** del módulo) cubriendo `CE3a`–`CE3h`.

---

## 1. Preparación de datos, división y entrenamiento supervisado

En el **aprendizaje supervisado** cada ejemplo dispone de una etiqueta objetivo $y$. Para obtener modelos fiables en producción, el flujo exige:

1. **Verificación de etiquetas y partición estricta:** dividir en *entrenamiento*, *validación* (o validación cruzada estratificada $K$-fold) y *prueba* (*test*), respetando el orden cronológico en datos temporales.
2. **Preprocesamiento encapsulado en `Pipeline`:** imputación, escalado, codificación y selección de características relevantes ajustadas únicamente con datos de entrenamiento para evitar **fuga de datos (*data leakage*)**.
3. **Optimización de hiperparámetros:** búsqueda en rejilla, aleatoria o bayesiana (`Optuna`) evaluada sobre la métrica de negocio adecuada (F1, PR-AUC, RMSE, MAE).

<iframe class="anatomy-embed" src="../../assets/ud03/ciclo-supervisado-completo.html" loading="lazy"></iframe>

## 2. Mitigación de riesgos, inferencia y validación final

Los principales riesgos de un modelo supervisado en producción son el **sobreajuste**, el **desbalanceo severo**, el **data leakage**, la **mala calibración de probabilidades** y el **concept/data drift**. Antes de desplegar el pipeline serializado para predecir nuevos casos, se realiza una única evaluación final sobre el conjunto de prueba, acompañada de análisis de importancia por permutación y ajuste del umbral de decisión según el coste de falsos positivos y falsos negativos.

<iframe class="anatomy-embed" src="../../assets/ud03/riesgos-metricas-supervisado.html" loading="lazy"></iframe>

---

## Actividades y recursos de la unidad

- **Boletín práctico:** [Boletín UD3](../../ejercicios/ud03.md)
  - [Ejercicio 1 · Pipeline supervisado completo con tuning y exportación](../../ejercicios/ud03.md#ex1-pipeline-supervisado-tuning) (`CE3a`, `CE3b`, `CE3c`, `CE3d`, `CE3e`, `CE3f`, `CE3h`)
  - [Ejercicio 2 · Detección de data leakage, ajuste de umbral y calibración](../../ejercicios/ud03.md#ex2-auditoria-riesgos-leakage) (`CE3d`, `CE3g`, `CE3h`)
- **Manual complementario:** [Pipelines reproducibles en scikit-learn sin data leakage](../../recursos/manuales/pipelines-sklearn-validacion.md)
- **Vídeo recomendado:** [UD3 · Aprendizaje supervisado: entrenamiento, optimización y mitigación de riesgos](../../recursos/videos.md#ud03-video)
