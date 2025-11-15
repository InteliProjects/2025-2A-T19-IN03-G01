import pandas as pd
import numpy as np
import json
import os
import time
from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from app.model_utils import predict_from_excel, load_model, preprocess_data
from io import BytesIO
from app.dashboard_utils import preprocess_dashboard_excel, process_dashboard_data
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

app = FastAPI()

# --- Configuração do CORS ---
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Diretório para arquivos gerados (downloads)
BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
OUTPUT_DIR = os.path.join(BASE_DIR, "data", "output")
os.makedirs(OUTPUT_DIR, exist_ok=True)

# Monta rota estática para downloads
app.mount("/downloads", StaticFiles(directory=OUTPUT_DIR), name="downloads")

# --- Carrega modelo ---
try:
    model = load_model()

except Exception as e:
   
    model = None

# --- ENDPOINT EXCEL ---
@app.post("/predict_excel")
async def predict_excel(file: UploadFile = File(...)):
    if model is None:
        return {"error": "Modelo não carregado."}

    file_bytes = await file.read()
    try:
        df_pred = predict_from_excel(file_bytes, model)
        # Normaliza para JSON
        df_pred = df_pred.replace([np.inf, -np.inf], np.nan).where(pd.notnull(df_pred), None)
        records = json.loads(df_pred.to_json(orient="records", force_ascii=False))

        # Salva CSV para download
        ts = int(time.time())
        safe_name = os.path.splitext(file.filename or "upload.xlsx")[0]
        csv_name = f"predicoes_{safe_name}_{ts}.csv"
        csv_path = os.path.join(OUTPUT_DIR, csv_name)
        # Garante encoding e separador padrão
        df_pred.to_csv(csv_path, index=False, encoding="utf-8")

        download_url = f"/downloads/{csv_name}"

        return {"records": records, "download_url": download_url}
    except Exception as e:
        return {"error": str(e)}

# --- Modelo de entrada individual ---
class PredictInput(BaseModel):
    dia: int
    mes: int
    ano: int
    volume: float
    produto: str         # "calcario" ou "gesso"
    unidade: str
    fornecedor: str

# --- ENDPOINT INDIVIDUAL ---
@app.post("/predict_single")
async def predict_single(data: PredictInput):
    if model is None:
        return {"error": "Modelo não carregado."}

    try:
        df = pd.DataFrame([{
            "dia": data.dia,
            "mes": data.mes,
            "ano": data.ano,
            "Volume graneis solidos": data.volume,
            "Total Imposto": 0,
            "UNIDADE": data.unidade,
            "MODAL AJUSTADO_calcario": 1 if data.produto.lower() == "calcario" else 0,
            "MODAL AJUSTADO_gesso": 1 if data.produto.lower() == "gesso" else 0,
            f"Fornecedor_{data.fornecedor}": 1
        }])

        for col in model.feature_names_in_:
            if col not in df.columns:
                df[col] = 0

        df = df[model.feature_names_in_]

        y_pred = model.predict(df)
        resultado = float(y_pred[0])

        return {"previsao_valor_cte": resultado}

    except Exception as e:
        return {"error": str(e)}

@app.post("/dashboard")
async def dashboard(file: UploadFile = File(...)):
    try:
        file_bytes = await file.read()
        # Lê o Excel da sheet correta
        df = pd.read_excel(BytesIO(file_bytes), sheet_name='BASE CTE', engine='openpyxl')

        # Pré-processa o DataFrame
        df = preprocess_dashboard_excel(df)

        # Processa e gera resumo para o dashboard
        resumo = process_dashboard_data(df)

        return resumo

    except Exception as e:
        return {"error": str(e)}

# --- ENDPOINT DASHBOARD (GET) - retorna resumo a partir do CSV tratado ---
@app.get("/dashboard")
async def dashboard_get():
    try:
        base_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
        csv_path = os.path.join(base_dir, "data", "df_tratado.csv")
        df = pd.read_csv(csv_path)

        # Pré-processa e gera resumo para o dashboard
        df = preprocess_dashboard_excel(df)
        resumo = process_dashboard_data(df)

        # Inclui últimas previsões geradas (se existirem)
        recent_predictions = []
        try:
            # Busca o arquivo mais recente no diretório de saídas
            files = [f for f in os.listdir(OUTPUT_DIR) if f.endswith(".csv")]
            if files:
                files.sort(key=lambda n: os.path.getmtime(os.path.join(OUTPUT_DIR, n)), reverse=True)
                latest = os.path.join(OUTPUT_DIR, files[0])
                df_latest = pd.read_csv(latest)
                recent_predictions = json.loads(df_latest.head(50).to_json(orient="records", force_ascii=False))
        except Exception:
            # Silencia caso não haja arquivos ou erro de leitura
            recent_predictions = []

        return {"summary": resumo, "recent_predictions": recent_predictions}
    except Exception as e:
        return {"error": str(e)}