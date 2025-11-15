import { NextResponse } from "next/server"

export async function GET() {
  try {
    // Chamada para o backend
    const backendUrl = process.env.BACKEND_URL || "http://localhost:8000"
    const response = await fetch(`${backendUrl}/dashboard`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })

    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json({ error: data.error || "Erro ao carregar dashboard" }, { status: response.status })
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error("Erro na API dashboard:", error)
    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 })
  }
}
