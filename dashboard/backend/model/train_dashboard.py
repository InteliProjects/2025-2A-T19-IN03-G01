import os
import pandas as pd
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score
import joblib

# Criar pastas
os.makedirs("model", exist_ok=True)
os.makedirs("data", exist_ok=True)

# Carrega base tratada
df = pd.read_csv("data/df_tratado.csv")

cols_usadas = ["Valor CT-e", "Volume graneis solidos", "mes", "ano", "dia"]
df_km = df[cols_usadas].copy()

# Normaliza
scaler = StandardScaler()
X_scaled = scaler.fit_transform(df_km)

# Salva o scaler
SCALER_PATH = "model/scaler.pkl"
joblib.dump(scaler, SCALER_PATH)
print(f"Scaler salvo em {SCALER_PATH}")

# Grid de parâmetros
param_grid = {
    "n_clusters": [2, 3, 4, 5, 6],
    "n_init": [10, 20, 50],
    "max_iter": [300, 500]
}

melhor_score = -1
melhor_params = None

# Busca do melhor KMeans
for k in param_grid["n_clusters"]:
    for n in param_grid["n_init"]:
        for it in param_grid["max_iter"]:
            modelo = KMeans(n_clusters=k, n_init=n, max_iter=it, random_state=42)
            labels = modelo.fit_predict(X_scaled)
            score = silhouette_score(X_scaled, labels)
            if score > melhor_score:
                melhor_score = score
                melhor_params = (k, n, it)

# Treina KMeans com melhor configuração
melhor_modelo = KMeans(
    n_clusters=melhor_params[0],
    n_init=melhor_params[1],
    max_iter=melhor_params[2],
    random_state=42
)
melhor_modelo.fit(X_scaled)

# Salva o modelo KMeans
KMEANS_PATH = "model/kmeans_model.pkl"
joblib.dump(melhor_modelo, KMEANS_PATH)
print(f"KMeans salvo em {KMEANS_PATH}")
print(f"Melhor configuração: {melhor_params}, Silhouette: {melhor_score:.4f}")
