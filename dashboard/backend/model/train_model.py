import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from xgboost import XGBRegressor
import joblib
import os

# Criar pastas se não existirem
os.makedirs("model", exist_ok=True)
os.makedirs("data", exist_ok=True)

# Carregar base filtrada
df = pd.read_csv("data/df_tratado.csv")

target = 'Valor CT-e'
features = [c for c in df.columns if c not in [target, 'Data da Emissão', 'Mes_nome', 'Data_completa']]

X = df[features]
y = df[target]

# Identificar tipos de variáveis
cat_cols = X.select_dtypes(include=['object', 'category']).columns.tolist()
num_cols = X.select_dtypes(include=['int64', 'float64']).columns.tolist()

# Criar pipeline
preprocessor = ColumnTransformer(
    transformers=[
        ('num', StandardScaler(), num_cols),
        ('cat', OneHotEncoder(handle_unknown='ignore'), cat_cols)
    ]
)

pipeline = Pipeline([
    ('preprocessor', preprocessor),
    ('regressor', XGBRegressor(
        n_estimators=300,
        learning_rate=0.05,
        max_depth=5,
        random_state=42
    ))
])

# Treinar o modelo
pipeline.fit(X, y)

# Salvar modelo treinado
joblib.dump(pipeline, "model/frete_model.pkl")
print("Modelo salvo com sucesso em 'model/frete_model.pkl'")
