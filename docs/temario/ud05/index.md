---
hide:
  - navigation
---

# UD5 · Redes neuronales y Deep Learning con PyTorch

## Objetivos y criterios de evaluación

Esta unidad desarrolla el **[RA5](../../guia/resultados-aprendizaje/ra5.md)** (*Aplica modelos computacionales de redes neuronales comparándolos con otros métodos de inteligencia artificial.*, **16 %** del módulo) cubriendo `CE5a`–`CE5d`.

---

## 1. Arquitecturas de redes neuronales y Deep Learning

Las **redes neuronales artificiales** aproximan funciones complejas componiendo transformaciones lineales y activaciones no lineales (`ReLU`, `GELU`, `Sigmoid`). La elección de la arquitectura depende del tipo de dato:

- **MLP (Perceptrón multicapa):** datos vectoriales densos y cabezas de clasificación.
- **CNN (Convolucionales):** extracción jerárquica de bordes, texturas y objetos en imágenes.
- **RNN / LSTM / GRU:** modelado secuencial con estado oculto.
- **Transformers:** mecanismos de autoatención paralelizables líderes en PLN y visión (*ViT*).

El entrenamiento mediante **retropropagación** (*backpropagation*) ajusta los pesos minimizando una función de pérdida con optimizadores como `AdamW`, combinando `BatchNorm`/`LayerNorm`, `Dropout`, aumento de datos y *early stopping* para generalizar.

<iframe class="anatomy-embed" src="../../assets/ud05/arquitecturas-dl.html" loading="lazy"></iframe>

## 2. Comparativa con otros métodos e inspección de redes entrenadas

Frente a los árboles potenciados (`XGBoost`/`LightGBM`) o métodos clásicos, las redes profundas requieren más datos y cómputo y ofrecen menor interpretabilidad directa, pero resultan insustituibles en datos no estructurados y *Transfer Learning*. Reconocer y auditar una red entrenada implica examinar su topología, número de parámetros, curvas de aprendizaje, formato (`state_dict`/ONNX) y rendimiento en el conjunto de prueba.

<iframe class="anatomy-embed" src="../../assets/ud05/dl-vs-ml-inspeccion.html" loading="lazy"></iframe>

---

## Actividades y recursos de la unidad

- **Boletín práctico:** [Boletín UD5](../../ejercicios/ud05.md)
  - [Ejercicio 1 · Entrenamiento de una red neuronal en PyTorch y comparativa con ML clásico](../../ejercicios/ud05.md#ex1-mlp-pytorch-vs-ml) (`CE5a`, `CE5b`, `CE5c`)
  - [Ejercicio 2 · Inspección, persistencia y verificación de una red entrenada](../../ejercicios/ud05.md#ex2-inspeccion-red-entrenada) (`CE5a`, `CE5d`)
- **Manual complementario:** [Entrenamiento estructurado de redes neuronales en PyTorch](../../recursos/manuales/pytorch-entrenamiento-gpu-cpu.md)
- **Vídeo recomendado:** [UD5 · Redes neuronales y Deep Learning con PyTorch](../../recursos/videos.md#ud05-video)
