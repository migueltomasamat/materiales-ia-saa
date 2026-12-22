# Pipelines reproducibles en scikit-learn sin data leakage

## Instalación con `uv`

```bash
uv init lab-saa --python 3.13
cd lab-saa
uv add numpy pandas scikit-learn xgboost optuna matplotlib seaborn
```

## Regla de oro contra el *data leakage*

Cualquier escalador, imputador o codificador debe ajustarse **exclusivamente** dentro de un `Pipeline` / `ColumnTransformer` sobre el conjunto de entrenamiento:

```python
from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.ensemble import HistGradientBoostingClassifier

pre = ColumnTransformer([
    ("num", Pipeline([("imp", SimpleImputer(strategy="median")), ("sc", StandardScaler())]), num_cols),
    ("cat", OneHotEncoder(handle_unknown="ignore"), cat_cols),
])
pipe = Pipeline([("pre", pre), ("clf", HistGradientBoostingClassifier(random_state=42))])
```

[&larr; Volver a Manuales prácticos](index.md)
