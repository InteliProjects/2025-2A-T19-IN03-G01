import pandas as pd

def align_columns(df_tratado: pd.DataFrame, model):
    """
    Alinha as colunas do DataFrame às colunas do modelo.
    Colunas faltantes recebem 0, colunas extras são removidas.
    """
    try:
        model_cols = model.feature_names_in_
    except AttributeError:
        # fallback: usa as colunas do df_tratado
        model_cols = df_tratado.columns.tolist()

    # Adiciona colunas faltantes
    for col in model_cols:
        if col not in df_tratado.columns:
            df_tratado[col] = 0

    # Remove colunas extras
    df_tratado = df_tratado[model_cols]

    return df_tratado

def predict(df_tratado: pd.DataFrame, model):
    """Retorna previsões do modelo, alinhando colunas corretamente"""
    df_alinhado = align_columns(df_tratado, model)
    preds = model.predict(df_alinhado)
    return preds
