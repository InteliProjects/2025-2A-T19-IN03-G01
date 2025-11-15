import { type NextRequest, NextResponse } from "next/server"

export const runtime = "nodejs"

export async function POST(request: NextRequest) {
  try {
    // Encaminha o corpo original (multipart) diretamente para o backend,
    // preservando os headers, para evitar incompatibilidades na reconstrução do FormData
    const backendUrl = process.env.BACKEND_URL || "http://localhost:8000"
    const contentType = request.headers.get("content-type") || undefined

    const response = await fetch(`${backendUrl}/predict_excel`, {
      method: "POST",
      headers: contentType ? { "content-type": contentType } : undefined,
      body: request.body as any,
      duplex: "half",
    } as any)

    // Tenta parsear JSON; se falhar, captura texto bruto
    let data: any
    try {
      data = await response.json()
    } catch {
      const txt = await response.text()
      return NextResponse.json({ error: txt || "Resposta inválida do backend" }, { status: response.status || 500 })
    }

    if (!response.ok) {
      const err = data?.error || "Erro ao processar planilha"
      return NextResponse.json({ error: err }, { status: response.status })
    }

    // Garante forma esperada pelo front
    if (Array.isArray(data)) {
      return NextResponse.json({ records: data, download_url: null })
    }
    return NextResponse.json(data)
  } catch (error) {
    console.error("Erro na API predict-excel:", error)
    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 })
  }
}
