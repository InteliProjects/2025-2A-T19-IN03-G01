import joblib
import pandas as pd
import os
import matplotlib.pyplot as plt
import matplotlib
import base64
from io import BytesIO

# Configura matplotlib para não usar display
matplotlib.use('Agg')

SCALER_PATH = os.path.join(os.path.dirname(__file__), "..", "model", "scaler.pkl")
KMEANS_PATH = os.path.join(os.path.dirname(__file__), "..", "model", "kmeans_model.pkl")

# Carrega modelos
scaler = joblib.load(SCALER_PATH)
kmeans = joblib.load(KMEANS_PATH)

def preprocess_dashboard_excel(df):
    """
    Pré-processa o Excel enviado pelo usuário para o dashboard.
    Garante que as colunas dia, mes e ano existam.
    """
    df.columns = df.columns.str.strip()

    # Se a coluna 'Data da Emissão' existir, gera dia, mes e ano
    if 'Data da Emissão' in df.columns:
        df['Data da Emissão'] = pd.to_datetime(df['Data da Emissão'], errors='coerce')
        df['dia'] = df['Data da Emissão'].dt.day
        df['mes'] = df['Data da Emissão'].dt.month
        df['ano'] = df['Data da Emissão'].dt.year

    # Preenche valores faltantes numéricos básicos
    numeric_cols = ['Valor CT-e', 'Volume graneis solidos']
    for col in numeric_cols:
        if col in df.columns:
            df[col] = pd.to_numeric(df[col], errors='coerce').fillna(0)
        else:
            df[col] = 0

    # Padroniza colunas categóricas importantes
    cat_cols = ['MODAL AJUSTADO', 'UNIDADE', 'Fornecedor']
    for col in cat_cols:
        if col in df.columns:
            df[col] = df[col].astype(str).str.strip().str.lower()
        else:
            df[col] = 'desconhecido'

    return df


def process_dashboard_data(df):
    """
    Recebe DataFrame pré-processado e retorna informações para dashboard.
    """
    # Garante que dia, mes, ano existam
    for col in ['dia', 'mes', 'ano']:
        if col not in df.columns:
            df[col] = 0

    # Seleciona colunas numéricas
    num_cols = ["Valor CT-e", "Volume graneis solidos", "mes", "ano", "dia"]
    X_num = df[num_cols]

    # Normaliza
    X_scaled = scaler.transform(X_num)

    # Gera clusters
    df["Cluster"] = kmeans.predict(X_scaled)

    # Define períodos de safra
    soja_meses = [2,3,4,5]
    milho_meses = [7,8,9]

    def classificar_safra(mes):
        if mes in soja_meses:
            return "Safra Soja"
        elif mes in milho_meses:
            return "Safra Milho"
        else:
            return "Fora da Safra"

    df["Periodo Safra"] = df["mes"].apply(classificar_safra)

    # Define pico de safra
    def definir_pico(row):
        if row["Cluster"] == 0 and row["Periodo Safra"] in ["Safra Soja", "Safra Milho"]:
            return "Sim"
        else:
            return "Não"
    df["Pico de Safra"] = df.apply(definir_pico, axis=1)

    # Métricas resumidas
    resumo = {
        "media_valor_cte_por_cluster": df.groupby("Cluster")["Valor CT-e"].mean().to_dict(),
        "distribuicao_cluster_por_safra": pd.crosstab(df["Cluster"], df["Periodo Safra"]).to_dict(),
        "pico_de_safra": df["Pico de Safra"].value_counts().to_dict()
    }

    # Gera gráficos
    charts = generate_charts(df)
    resumo["charts"] = charts

    return resumo


def generate_charts(df):
    """Gera gráficos em base64 para o dashboard"""
    charts = {}
    
    try:
        # Gráfico 1: Distribuição de Clusters
        plt.figure(figsize=(10, 6))
        df['Cluster'].value_counts().plot(kind='bar', color=['#005A7D', '#EE7202', '#F7A600'])
        plt.title('Distribuição de Clusters', fontsize=14, fontweight='bold')
        plt.xlabel('Cluster')
        plt.ylabel('Frequência')
        plt.xticks(rotation=0)
        plt.tight_layout()
        
        buffer = BytesIO()
        plt.savefig(buffer, format='png', dpi=100, bbox_inches='tight')
        buffer.seek(0)
        charts['chart1'] = base64.b64encode(buffer.getvalue()).decode()
        plt.close()
        
        # Gráfico 2: Valor CT-e por Período de Safra
        plt.figure(figsize=(10, 6))
        df.groupby('Periodo Safra')['Valor CT-e'].mean().plot(kind='bar', color=['#005A7D', '#EE7202', '#F7A600'])
        plt.title('Valor Médio CT-e por Período de Safra', fontsize=14, fontweight='bold')
        plt.xlabel('Período de Safra')
        plt.ylabel('Valor Médio CT-e')
        plt.xticks(rotation=45)
        plt.tight_layout()
        
        buffer = BytesIO()
        plt.savefig(buffer, format='png', dpi=100, bbox_inches='tight')
        buffer.seek(0)
        charts['chart2'] = base64.b64encode(buffer.getvalue()).decode()
        plt.close()
        
        # Gráfico 3: Volume por Mês
        plt.figure(figsize=(12, 6))
        df.groupby('mes')['Volume graneis solidos'].sum().plot(kind='line', marker='o', color='#005A7D', linewidth=2)
        plt.title('Volume Total por Mês', fontsize=14, fontweight='bold')
        plt.xlabel('Mês')
        plt.ylabel('Volume Total')
        plt.grid(True, alpha=0.3)
        plt.tight_layout()
        
        buffer = BytesIO()
        plt.savefig(buffer, format='png', dpi=100, bbox_inches='tight')
        buffer.seek(0)
        charts['chart3'] = base64.b64encode(buffer.getvalue()).decode()
        plt.close()
        
    except Exception as e:
        print(f"Erro ao gerar gráficos: {e}")
        # Retorna gráficos vazios em caso de erro
        charts = {
            'chart1': None,
            'chart2': None,
            'chart3': None
        }
    
    return charts
