import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validação básica
    const { dia, mes, ano, produto, volume, unidade, fornecedor } = body

    if (!dia || !mes || !ano || !produto || !volume || !unidade || !fornecedor) {
      return NextResponse.json({ error: "Todos os campos são obrigatórios" }, { status: 400 })
    }

    // Chamada para o backend
    const backendUrl = process.env.BACKEND_URL || "http://localhost:8000"
    const response = await fetch(`${backendUrl}/predict_single`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        dia,
        mes,
        ano,
        produto,
        volume,
        unidade,
        fornecedor,
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json({ error: data.error || "Erro ao processar previsão" }, { status: response.status })
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error("Erro na API predict-single:", error)
    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 })
  }
}
