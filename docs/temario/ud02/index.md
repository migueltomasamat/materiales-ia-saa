---
hide:
  - navigation
---

# UD2 · Paradigmas, técnicas y ecosistema de herramientas de Machine Learning

## Objetivos y criterios de evaluación

Esta unidad desarrolla el **[RA2](../../guia/resultados-aprendizaje/ra2.md)** (*Determina técnicas y herramientas de sistemas de aprendizaje automático (Machine Learning), testeando su aplicabilidad para la resolución de problemas.*, **17 %** del módulo) cubriendo `CE2a`–`CE2e`.

---

## 1. Principios de los sistemas de aprendizaje automático

Todo sistema de **Machine Learning** busca aprender una función $f(x)$ a partir de ejemplos que **generalice** correctamente sobre datos nunca vistos. Su rendimiento está gobernado por el **compromiso sesgo-varianza**: un modelo demasiado rígido sufre infraajuste (*underfitting*), mientras que uno excesivamente complejo memoriza el ruido del entrenamiento (*overfitting*).

<iframe class="anatomy-embed" src="../../assets/ud02/sesgo-varianza-principios.html" loading="lazy"></iframe>

## 2. Tipos de aprendizaje automático, técnicas y herramientas

| Paradigma | Datos disponibles | Tareas típicas | Técnicas clave | Herramientas Python |
| :--- | :--- | :--- | :--- | :--- |
| **Supervisado** | Pares $(X, y)$ | Clasificación, regresión | Regresión logística, SVM, Random Forest, XGBoost | `scikit-learn`, `xgboost`, `lightgbm` |
| **No supervisado** | Solo $X$ | Clustering, reducción dim., anomalías | K-Means, DBSCAN/HDBSCAN, PCA, UMAP, Isolation Forest | `scikit-learn`, `umap-learn` |
| **Semisupervisado** | Pocos $(X, y)$ + muchos $X$ | Etiquetado a escala | Self-training, Label Spreading | `scikit-learn`, `PyTorch` |
| **Por refuerzo** | Interacción estado-acción-recompensa | Control, juegos, optimización | Q-Learning, DQN, PPO | `gymnasium`, `stable-baselines3` |

<iframe class="anatomy-embed" src="../../assets/ud02/paradigmas-ml.html" loading="lazy"></iframe>

---

## Actividades y recursos de la unidad

- **Boletín práctico:** [Boletín UD2](../../ejercicios/ud02.md)
  - [Ejercicio 1 · Selección de paradigmas, algoritmos y herramientas ML](../../ejercicios/ud02.md#ex1-asociacion-paradigmas-herramientas) (`CE2a`, `CE2b`, `CE2c`, `CE2d`, `CE2e`)
  - [Ejercicio 2 · Benchmark reproducible de técnicas con `scikit-learn`](../../ejercicios/ud02.md#ex2-benchmark-baseline-sklearn) (`CE2a`, `CE2c`, `CE2e`)
- **Manual complementario:** [Pipelines reproducibles en scikit-learn sin data leakage](../../recursos/manuales/pipelines-sklearn-validacion.md)
- **Vídeo recomendado:** [UD2 · Paradigmas, técnicas y ecosistema de herramientas de Machine Learning](../../recursos/videos.md#ud02-video)
