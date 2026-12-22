---
hide:
  - navigation
---

# Guía didáctica

## Presentación

El módulo profesional **Sistemas de Aprendizaje Automático (`5072`)** profundiza en la frontera entre IA débil, IA fuerte y Machine Learning, los paradigmas y herramientas de aprendizaje automático, el ciclo riguroso de modelos supervisados (división, validación cruzada, optimización y mitigación de *overfitting/leakage*), el aprendizaje no supervisado (*clustering*, reducción dimensional y detección de anomalías), las redes neuronales profundas (*Deep Learning* con PyTorch) y la evaluación integral de sistemas ML aplicados a grandes volúmenes de datos.

## Características del módulo profesional

| Característica | Detalle |
| :--- | :--- |
| **Código oficial** | `5072` — Sistemas de Aprendizaje Automático |
| **Curso de especialización** | Curso de Especialización en Inteligencia Artificial y Big Data (Grado Superior · Nivel Máster de FP) |
| **Normativa de referencia** | RD 279/2021 (`BOE-A-2021-7686`) |
| **Duración básica estatal** | 50 horas (5 créditos ECTS) |
| **Atribución docente** | Cuerpo de Profesores de Enseñanza Secundaria · Especialidad Informática |

## Metodología y entregas

Metodología orientada a experimentación rigurosa en **Python 3.13** con `scikit-learn`, `PyTorch` y `uv`. Cada unidad exige construir pipelines sin fuga de datos (*data leakage*), validar estadísticamente los resultados y justificar la elección del algoritmo frente a alternativas más simples.

!!! info "Gestión de entregas, plazos y avisos de grupo"
    Las entregas evaluables, plazos concretos, pruebas y avisos específicos de cada grupo se gestionan a través de **Aules**.

## Contenidos del módulo profesional

| Unidad | Título | RA asociado | Peso del RA | Boletín |
| :---: | :--- | :---: | :---: | :---: |
| **UD1** | [Inteligencia Artificial débil, fuerte y fronteras con el Machine Learning](../temario/ud01/index.md) | [RA1](resultados-aprendizaje/ra1.md) | 17 % | [Boletín UD1](../ejercicios/ud01.md) |
| **UD2** | [Paradigmas, técnicas y ecosistema de herramientas de Machine Learning](../temario/ud02/index.md) | [RA2](resultados-aprendizaje/ra2.md) | 17 % | [Boletín UD2](../ejercicios/ud02.md) |
| **UD3** | [Aprendizaje supervisado: entrenamiento, optimización y mitigación de riesgos](../temario/ud03/index.md) | [RA3](resultados-aprendizaje/ra3.md) | 17 % | [Boletín UD3](../ejercicios/ud03.md) |
| **UD4** | [Aprendizaje no supervisado: clustering, reducción dimensional y anomalías](../temario/ud04/index.md) | [RA4](resultados-aprendizaje/ra4.md) | 17 % | [Boletín UD4](../ejercicios/ud04.md) |
| **UD5** | [Redes neuronales y Deep Learning con PyTorch](../temario/ud05/index.md) | [RA5](resultados-aprendizaje/ra5.md) | 16 % | [Boletín UD5](../ejercicios/ud05.md) |
| **UD6** | [Evaluación de calidad, principios de computación y extracción a gran escala](../temario/ud06/index.md) | [RA6](resultados-aprendizaje/ra6.md) | 16 % | [Boletín UD6](../ejercicios/ud06.md) |

## Contenidos mínimos

| Unidad / RA | Contenidos mínimos exigibles |
| :---: | :--- |
| **UD1 · [RA1](resultados-aprendizaje/ra1.md)** *(17 %)* | Especificidades de IA débil (ANI) y fuerte (AGI), relación IA vs Machine Learning vs Deep Learning, ámbitos de aplicación, problemas abordables y ventajas comparativas. |
| **UD2 · [RA2](resultados-aprendizaje/ra2.md)** *(17 %)* | Principios del aprendizaje automático (generalización, sesgo-varianza), tipos de ML (supervisado, no supervisado, semisupervisado, refuerzo), diferencias y asociación de algoritmos y herramientas Python. |
| **UD3 · [RA3](resultados-aprendizaje/ra3.md)** *(17 %)* | Preparación de datos etiquetados, división train/val/test, ingeniería de características, evaluación en validación, ajuste de hiperparámetros, inferencia en producción, mitigación de riesgos (leakage, drift, desbalanceo) y validación final. |
| **UD4 · [RA4](resultados-aprendizaje/ra4.md)** *(17 %)* | Problemas del aprendizaje no supervisado, técnicas (K-Means, jerárquico, DBSCAN/HDBSCAN, PCA, t-SNE/UMAP, Isolation Forest), implementación práctica y optimización/validación intrínseca y extrínseca. |
| **UD5 · [RA5](resultados-aprendizaje/ra5.md)** *(16 %)* | Arquitecturas neuronales (MLP, CNN, RNN/LSTM, Transformers), entrenamiento profundo (retropropagación, optimizadores, regularización, transfer learning), comparativa con ML clásico e inspección de redes entrenadas. |
| **UD6 · [RA6](resultados-aprendizaje/ra6.md)** *(16 %)* | Valoración de conveniencia de algoritmos, evaluación práctica de principios de IA, integración de principios de computación (complejidad, paralelismo, memoria), desarrollo de aplicaciones inteligentes y extracción automática de información en grandes volúmenes de datos. |

## Bibliografía recomendada

| Portada | Título | Autor/es | Editorial | Año | ISBN |
| :---: | :--- | :--- | :--- | :---: | :--- |
| [![Portada Hands-On Machine Learning with Scikit-Learn, Keras & TensorFlow (3rd ed.)](../assets/bibliografia/geron-2022.svg){ .book-cover-thumb }](../recursos/bibliografia/geron-2022.md) | [**Hands-On Machine Learning with Scikit-Learn, Keras & TensorFlow (3rd ed.)**](../recursos/bibliografia/geron-2022.md) | Aurélien Géron | O'Reilly Media | 2022 | `978-1-098-12597-4` |
| [![Portada Sistemas de Aprendizaje Automático](../assets/bibliografia/soria-saa-2023.svg){ .book-cover-thumb }](../recursos/bibliografia/soria-saa-2023.md) | [**Sistemas de Aprendizaje Automático**](../recursos/bibliografia/soria-saa-2023.md) | Emilio Soria Olivas et al. | RA-MA | 2023 | `978-84-19444-97-4` |
| [![Portada Machine Learning with PyTorch and Scikit-Learn](../assets/bibliografia/raschka-2022.svg){ .book-cover-thumb }](../recursos/bibliografia/raschka-2022.md) | [**Machine Learning with PyTorch and Scikit-Learn**](../recursos/bibliografia/raschka-2022.md) | Sebastian Raschka, Yuxi Liu y Vahid Mirjalili | Packt Publishing | 2022 | `978-1-80181-931-2` |

## Evaluación

### Resultados de aprendizaje

| RA | Resultado de aprendizaje | Unidad | Peso en el módulo |
| :---: | :--- | :---: | :---: |
| [**RA1**](resultados-aprendizaje/ra1.md) | [Caracteriza la Inteligencia Artificial fuerte y débil determinando usos y posibilidades.](resultados-aprendizaje/ra1.md) | [UD1](../temario/ud01/index.md) | **17 %** |
| [**RA2**](resultados-aprendizaje/ra2.md) | [Determina técnicas y herramientas de sistemas de aprendizaje automático (Machine Learning), testeando su aplicabilidad para la resolución de problemas.](resultados-aprendizaje/ra2.md) | [UD2](../temario/ud02/index.md) | **17 %** |
| [**RA3**](resultados-aprendizaje/ra3.md) | [Aplica algoritmos de aprendizaje supervisado, optimizando el resultado del modelo y minimizando los riesgos asociados.](resultados-aprendizaje/ra3.md) | [UD3](../temario/ud03/index.md) | **17 %** |
| [**RA4**](resultados-aprendizaje/ra4.md) | [Aplica técnicas de aprendizaje no supervisado relacionándolas con los tipos de problemas que tratan de resolver.](resultados-aprendizaje/ra4.md) | [UD4](../temario/ud04/index.md) | **17 %** |
| [**RA5**](resultados-aprendizaje/ra5.md) | [Aplica modelos computacionales de redes neuronales comparándolos con otros métodos de inteligencia artificial.](resultados-aprendizaje/ra5.md) | [UD5](../temario/ud05/index.md) | **16 %** |
| [**RA6**](resultados-aprendizaje/ra6.md) | [Valora la calidad de los resultados obtenidos en la práctica con sistemas de aprendizaje automático integrando principios fundamentales de la computación.](resultados-aprendizaje/ra6.md) | [UD6](../temario/ud06/index.md) | **16 %** |
| **Total** | **6 resultados de aprendizaje** | **6 UDs** | **100 %** |

### Criterios de evaluación

Utiliza el filtro por **RA** o el buscador para consultar los **32 criterios de evaluación** oficiales (`RD 279/2021`).

<div class="ce-filter-widget" data-ce-filter-widget>
  <div class="ce-filter-controls">
    <div class="ce-filter-pills" role="group" aria-label="Filtrar criterios por Resultado de Aprendizaje">
      <button type="button" class="ce-pill is-active" data-ra="ALL" aria-pressed="true">Todos (32)</button>
      <button type="button" class="ce-pill" data-ra="RA1" aria-pressed="false">RA1 (17 %)</button>
      <button type="button" class="ce-pill" data-ra="RA2" aria-pressed="false">RA2 (17 %)</button>
      <button type="button" class="ce-pill" data-ra="RA3" aria-pressed="false">RA3 (17 %)</button>
      <button type="button" class="ce-pill" data-ra="RA4" aria-pressed="false">RA4 (17 %)</button>
      <button type="button" class="ce-pill" data-ra="RA5" aria-pressed="false">RA5 (16 %)</button>
      <button type="button" class="ce-pill" data-ra="RA6" aria-pressed="false">RA6 (16 %)</button>
    </div>
    <div class="ce-filter-row">
      <input type="search" class="ce-search-input" placeholder="Buscar por código (ej. CE1a) o palabra clave..." aria-label="Buscar criterio de evaluación" />
      <div class="ce-summary" aria-live="polite">
        <span class="ce-badge">Criterios: <strong data-ce-count>32</strong></span>
        <span class="ce-badge">Peso en RA: <strong data-ce-ra-sum>—</strong></span>
        <span class="ce-badge">Peso global: <strong data-ce-global-sum>100,00 %</strong></span>
      </div>
    </div>
  </div>
  <div class="ce-ra-banner" hidden></div>
  <div class="ce-table-wrap">
    <table class="ce-table">
      <thead>
        <tr>
          <th>RA</th>
          <th>Código</th>
          <th>Criterio de evaluación</th>
          <th class="num">Peso en RA</th>
          <th class="num">Peso global</th>
        </tr>
      </thead>
      <tbody>
        <tr data-ra="RA1" data-peso-ra="17.00" data-peso-global="2.89"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1a</td><td>Se han determinado las especificidades de Inteligencia Artificial fuerte y débil.</td><td class="num">17 %</td><td class="num">2,89 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="17.00" data-peso-global="2.89"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1b</td><td>Se han establecido las barreras entre la Inteligencia Artificial y el aprendizaje automático (Machine Learning).</td><td class="num">17 %</td><td class="num">2,89 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="17.00" data-peso-global="2.89"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1c</td><td>Se han diferenciado ámbitos de aplicación de la Inteligencia Artificial fuerte y débil.</td><td class="num">17 %</td><td class="num">2,89 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="17.00" data-peso-global="2.89"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1d</td><td>Se han identificado los problemas a los que puede hacer frente la Inteligencia Artificial débil.</td><td class="num">17 %</td><td class="num">2,89 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="16.00" data-peso-global="2.72"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1e</td><td>Se han identificado los problemas a los que puede hacer frente la Inteligencia Artificial fuerte.</td><td class="num">16 %</td><td class="num">2,72 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="16.00" data-peso-global="2.72"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1f</td><td>Se han reconocido las ventajas que proporciona cada tipo en la resolución de los problemas.</td><td class="num">16 %</td><td class="num">2,72 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="20.00" data-peso-global="3.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2a</td><td>Se han identificado los principios de sistemas de aprendizaje automático.</td><td class="num">20 %</td><td class="num">3,40 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="20.00" data-peso-global="3.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2b</td><td>Se han determinado tipos y usos de sistemas de aprendizaje automático.</td><td class="num">20 %</td><td class="num">3,40 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="20.00" data-peso-global="3.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2c</td><td>Se han determinado técnicas y herramientas de sistemas de aprendizaje automático.</td><td class="num">20 %</td><td class="num">3,40 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="20.00" data-peso-global="3.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2d</td><td>Se han encontrado diferencias entre los tipos de sistemas de aprendizaje automático.</td><td class="num">20 %</td><td class="num">3,40 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="20.00" data-peso-global="3.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2e</td><td>Se han asociado técnicas y herramientas a cada tipo de sistemas de aprendizaje automático.</td><td class="num">20 %</td><td class="num">3,40 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="13.00" data-peso-global="2.21"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3a</td><td>Se han proporcionado los datos etiquetados al modelo.</td><td class="num">13 %</td><td class="num">2,21 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="13.00" data-peso-global="2.21"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3b</td><td>Se han seleccionado los datos de entrada, ya sean para la fase de entrenamiento, fase de validación o fase de testeo de datos entre otras.</td><td class="num">13 %</td><td class="num">2,21 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="13.00" data-peso-global="2.21"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3c</td><td>Se han utilizado los datos en la fase de entrenamiento para la construcción del modelo aplicando características relevantes obtenidas.</td><td class="num">13 %</td><td class="num">2,21 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="13.00" data-peso-global="2.21"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3d</td><td>Se ha evaluado el modelo con los datos obtenidos en la fase de validación.</td><td class="num">13 %</td><td class="num">2,21 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="12.00" data-peso-global="2.04"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3e</td><td>Se han ajustado los datos de aprendizaje supervisado en la fase de ajuste para mejorar el rendimiento de las diferentes características o parámetros.</td><td class="num">12 %</td><td class="num">2,04 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="12.00" data-peso-global="2.04"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3f</td><td>Se ha implementado el modelo para realizar predicciones sobre nuevos datos.</td><td class="num">12 %</td><td class="num">2,04 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="12.00" data-peso-global="2.04"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3g</td><td>Se han detectado y minimizado los riesgos asociados al modelo.</td><td class="num">12 %</td><td class="num">2,04 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="12.00" data-peso-global="2.04"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3h</td><td>Se ha optimizado el modelo de aprendizaje supervisado validando datos de prueba.</td><td class="num">12 %</td><td class="num">2,04 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="25.00" data-peso-global="4.25"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4a</td><td>Se han caracterizado los tipos de problemas que el aprendizaje no supervisado trata de resolver.</td><td class="num">25 %</td><td class="num">4,25 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="25.00" data-peso-global="4.25"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4b</td><td>Se han caracterizado las técnicas de aprendizaje no supervisado utilizadas para la resolución de dichos tipos de problemas.</td><td class="num">25 %</td><td class="num">4,25 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="25.00" data-peso-global="4.25"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4c</td><td>Se han aplicado algoritmos utilizados en el aprendizaje no supervisado.</td><td class="num">25 %</td><td class="num">4,25 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="25.00" data-peso-global="4.25"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4d</td><td>Se ha optimizado el modelo de aprendizaje no supervisado validando datos de prueba.</td><td class="num">25 %</td><td class="num">4,25 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="25.00" data-peso-global="4.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5a</td><td>Se han evaluado los modelos neuronales para elegir el más adecuado para cada clase de problema.</td><td class="num">25 %</td><td class="num">4,00 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="25.00" data-peso-global="4.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5b</td><td>Se han aplicado técnicas de aprendizaje profundo (deep learning) para entrenar redes de neuronas.</td><td class="num">25 %</td><td class="num">4,00 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="25.00" data-peso-global="4.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5c</td><td>Se han comparado las redes de neuronas artificiales con otros métodos de inteligencia artificial.</td><td class="num">25 %</td><td class="num">4,00 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="25.00" data-peso-global="4.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5d</td><td>Se ha reconocido una red de neuronas entrenada a partir de un conjunto de datos.</td><td class="num">25 %</td><td class="num">4,00 %</td></tr>
        <tr data-ra="RA6" data-peso-ra="20.00" data-peso-global="3.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra6/">RA6</a></td><td class="ce-code">CE6a</td><td>Se ha valorado la conveniencia de los algoritmos propuestos para dar solución a los problemas planteados.</td><td class="num">20 %</td><td class="num">3,20 %</td></tr>
        <tr data-ra="RA6" data-peso-ra="20.00" data-peso-global="3.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra6/">RA6</a></td><td class="ce-code">CE6b</td><td>Se ha evaluado la aplicación práctica de los principios y técnicas básicas de los sistemas inteligentes.</td><td class="num">20 %</td><td class="num">3,20 %</td></tr>
        <tr data-ra="RA6" data-peso-ra="20.00" data-peso-global="3.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra6/">RA6</a></td><td class="ce-code">CE6c</td><td>Se han integrado los principios fundamentales de la computación en la práctica para seleccionar, valorar y crear nuevos desarrollos tecnológicos.</td><td class="num">20 %</td><td class="num">3,20 %</td></tr>
        <tr data-ra="RA6" data-peso-ra="20.00" data-peso-global="3.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra6/">RA6</a></td><td class="ce-code">CE6d</td><td>Se han desarrollado sistemas y aplicaciones informáticas que utilizan técnicas de los sistemas inteligentes.</td><td class="num">20 %</td><td class="num">3,20 %</td></tr>
        <tr data-ra="RA6" data-peso-ra="20.00" data-peso-global="3.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra6/">RA6</a></td><td class="ce-code">CE6e</td><td>Se han desarrollado técnicas de aprendizaje computacional dedicadas a la extracción automática de información a partir de grandes volúmenes de datos.</td><td class="num">20 %</td><td class="num">3,20 %</td></tr>
        <tr class="ce-empty-row" hidden>
          <td colspan="5">No hay criterios de evaluación que coincidan con el filtro seleccionado.</td>
        </tr>
      </tbody>
      <tfoot>
        <tr>
          <td colspan="3">Total visible</td>
          <td class="num" data-ce-foot-ra>—</td>
          <td class="num" data-ce-foot-global>100,00 %</td>
        </tr>
      </tfoot>
    </table>
  </div>
</div>

### Instrumentos de evaluación

| Instrumento | Descripción | Ficha |
| :--- | :--- | :---: |
| [**Pruebas objetivas**](instrumentos/pruebas-objetivas.md) | Pruebas prácticas individuales y supuestos técnicos evaluando los criterios oficiales del módulo | [Ver detalle](instrumentos/pruebas-objetivas.md) |
| [**Actividades entregables**](instrumentos/actividades-entregables.md) | Boletines prácticos, laboratorios reproducibles, informes técnicos y repositorios entregados en Aules/GitHub | [Ver detalle](instrumentos/actividades-entregables.md) |
| [**Observación directa**](instrumentos/observacion-directa.md) | Seguimiento continuo en el aula de la metodología de trabajo, seguridad, depuración y rigor técnico | [Ver detalle](instrumentos/observacion-directa.md) |
| [**Exposiciones y defensa**](instrumentos/exposiciones.md) | Defensa técnica oral y demostración en vivo de los resultados, arquitecturas y evidencias generadas | [Ver detalle](instrumentos/exposiciones.md) |

## Contacto del profesor

| Campo | Información |
| :--- | :--- |
| **Docente** | Miguel Ángel Tomás Amat |
| **Centro** | IES Poeta Paco Mollà (Petrer) |
| **Correo electrónico** | `migueltomas.informatica@iespacomolla.es` |
| **GitHub** | [github.com/migueltomasamat](https://github.com/migueltomasamat) |
| **Tutorías y avisos de grupo** | Consultar horarios y convocatorias actualizadas en **Aules** |
