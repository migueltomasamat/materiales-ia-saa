# Entrenamiento estructurado de redes neuronales en PyTorch

## Bucle limpio de entrenamiento y validación

```python
import torch
import torch.nn as nn

device = torch.device("cuda" if torch.cuda.is_available() else "mps" if torch.backends.mps.is_available() else "cpu")

class MLP(nn.Module):
    def __init__(self, in_dim: int, out_dim: int):
        super().__init__()
        self.net = nn.Sequential(
            nn.Linear(in_dim, 64), nn.ReLU(), nn.Dropout(0.2),
            nn.Linear(64, 32), nn.ReLU(),
            nn.Linear(32, out_dim),
        )
    def forward(self, x):
        return self.net(x)
```

## Control de sobreajuste

- Usa `model.train()` en entrenamiento y `model.eval()` con `torch.no_grad()` en validación/test.
- Aplica *early stopping* monitorizando la pérdida de validación y guarda solo el mejor checkpoint (`state_dict`).

[&larr; Volver a Manuales prácticos](index.md)
