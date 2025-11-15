import os
import pandas as pd
import numpy as np
import joblib
from io import BytesIO

MODEL_PATH = os.path.join(os.path.dirname(__file__), "..", "model", "frete_model.pkl")

def load_model():
    """Carrega o modelo treinado"""
    model = joblib.load(MODEL_PATH)
    return model

def preprocess_data(df):
    """Pré-processamento do DataFrame de Excel"""
    df.columns = df.columns.str.strip()
    
    # Colunas essenciais
    colunas_essenciais = ['UNIDADE', 'Cidade de início de transporte', 'Volume graneis solidos',
                          'Valor CT-e', 'Fornecedor', 'MODAL AJUSTADO', 'Total Imposto']
    for col in colunas_essenciais:
        if col not in df.columns:
            raise ValueError(f"Coluna ausente: {col}")

    df_tratado = df[colunas_essenciais].copy()
    df_tratado['Volume graneis solidos'] = pd.to_numeric(df_tratado['Volume graneis solidos'], errors='coerce').fillna(0)
    df_tratado['Valor CT-e'] = pd.to_numeric(df_tratado['Valor CT-e'], errors='coerce').fillna(0)
    df_tratado['Total Imposto'] = pd.to_numeric(df_tratado['Total Imposto'], errors='coerce').fillna(0)

    # Padroniza categóricas
    colunas_categ = ['UNIDADE', 'Fornecedor', 'MODAL AJUSTADO', 'Cidade de início de transporte']
    for col in colunas_categ:
        df_tratado[col] = df_tratado[col].astype(str).str.strip().str.lower()

    # Cria coluna Rota + one-hot
    df_tratado['Rota'] = (df_tratado['MODAL AJUSTADO'].str.title() + '_' +
                          df_tratado['Cidade de início de transporte'].str.title() + '_' +
                          df_tratado['UNIDADE'].str.upper())
    df_tratado = pd.get_dummies(df_tratado, columns=['Rota'], drop_first=False, dtype=int)

    # One-hot para demais categóricas
    colunas_restantes = df_tratado.select_dtypes(include=['object']).columns.tolist()
    df_tratado = pd.get_dummies(df_tratado, columns=colunas_restantes, drop_first=False)

    # Ajusta Valor CT-e
    df_tratado['Valor CT-e'] = df_tratado['Valor CT-e'] - df_tratado['Total Imposto']

    return df_tratado

def predict_from_excel(file_bytes, model, head_only=True):
    """Processa Excel e retorna DataFrame com Preco_Previsto"""
    df = pd.read_excel(BytesIO(file_bytes), engine='openpyxl', sheet_name='BASE CTE')
    if head_only:
        df = df

    # Extrai mes e ano da Data da Emissão se existir
    if 'Data da Emissão' in df.columns:
        df['Data da Emissão'] = pd.to_datetime(df['Data da Emissão'], errors='coerce')
        df['mes'] = df['Data da Emissão'].dt.month
        df['ano'] = df['Data da Emissão'].dt.year
    else:
        # Se não houver Data da Emissão, cria colunas vazias
        df['mes'] = None
        df['ano'] = None

    df_tratado = preprocess_data(df)

    from model.predict import predict
    preds = predict(df_tratado, model)

    df['Preco_Previsto'] = preds[:len(df)]
    return df

def predict_for_suppliers(input_data: dict, model):
    """
    Recebe dict com:
    dia, mes, ano, volume, produto, unidade
    Retorna previsão para todos os fornecedores existentes no modelo
    """
    base_cols = list(model.feature_names_in_)
    df = pd.DataFrame([input_data])

    # Modal ajustado
    df['MODAL AJUSTADO_calcario'] = 1 if input_data['produto'].lower() == 'calcario' else 0
    df['MODAL AJUSTADO_gesso'] = 1 if input_data['produto'].lower() == 'gesso' else 0

    # Todas as outras colunas do modelo que não existem nos dados do usuário são 0
    for col in base_cols:
        if col not in df.columns:
            df[col] = 0

    df = df[base_cols]
    y_pred = model.predict(df)
    return float(y_pred[0])
