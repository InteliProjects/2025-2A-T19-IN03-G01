"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"

interface DashboardData {
  summary?: any
  recent_predictions?: any[]
  charts?: {
    chart1?: string
    chart2?: string
    chart3?: string
  }
}

export default function Dashboard() {
  const { toast } = useToast()
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await fetch("/api/dashboard")
        const data = await response.json()

        if (response.ok) {
          setDashboardData(data)
        } else {
          toast({
            title: "Erro",
            description: "Erro ao carregar dashboard",
            variant: "destructive",
          })
        }
      } catch (error) {
        toast({
          title: "Erro",
          description: "Erro ao conectar com o servidor",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    fetchDashboard()
  }, [toast])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="Logo" className="h-10 w-auto" />
          </div>
          <nav className="flex gap-8">
            <Link href="/dashboard" className="text-sm font-medium text-[#005A7D] hover:underline">
              Dashboard
            </Link>
            <Link href="/" className="text-sm font-medium text-[#005A7D] hover:underline">
              Consulta de Frete
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        <h1 className="mb-8 text-center text-2xl font-bold uppercase tracking-wide text-[#005A7D]">
          Análise dos Dados
        </h1>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#005A7D] border-t-transparent" />
          </div>
        ) : (
          <div className="space-y-6">
            {/* First Row - Two Charts */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <Card className="overflow-hidden">
                <CardContent className="p-0">
                  {dashboardData?.summary?.charts?.chart1 ? (
                    <img
                      src={`data:image/png;base64,${dashboardData.summary.charts.chart1}`}
                      alt="Gráfico 1"
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <div className="flex h-80 items-center justify-center bg-muted">
                      <p className="text-4xl font-light text-muted-foreground">Gráfico 1</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card className="overflow-hidden">
                <CardContent className="p-0">
                  {dashboardData?.summary?.charts?.chart2 ? (
                    <img
                      src={`data:image/png;base64,${dashboardData.summary.charts.chart2}`}
                      alt="Gráfico 2"
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <div className="flex h-80 items-center justify-center bg-muted">
                      <p className="text-4xl font-light text-muted-foreground">Gráfico 2</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Second Row - One Chart */}
            <div className="mx-auto max-w-3xl">
              <Card className="overflow-hidden">
                <CardContent className="p-0">
                  {dashboardData?.summary?.charts?.chart3 ? (
                    <img
                      src={`data:image/png;base64,${dashboardData.summary.charts.chart3}`}
                      alt="Gráfico 3"
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <div className="flex h-80 items-center justify-center bg-muted">
                      <p className="text-4xl font-light text-muted-foreground">Gráfico 3</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Recent Predictions Table */}
            {dashboardData?.recent_predictions && dashboardData.recent_predictions.length > 0 && (
              <div>
                <h2 className="mb-3 text-xl font-semibold text-[#005A7D]">Últimas previsões (upload)</h2>
                <div className="overflow-auto rounded border">
                  <table className="min-w-full text-sm">
                    <thead className="bg-muted">
                      <tr>
                        <th className="px-3 py-2 text-left font-medium text-muted-foreground">Mês</th>
                        <th className="px-3 py-2 text-left font-medium text-muted-foreground">Modal Ajustado</th>
                        <th className="px-3 py-2 text-left font-medium text-muted-foreground">UNIDADE</th>
                        <th className="px-3 py-2 text-left font-medium text-muted-foreground">Volume</th>
                        <th className="px-3 py-2 text-left font-medium text-muted-foreground">Fornecedor</th>
                        <th className="px-3 py-2 text-left font-medium text-muted-foreground">Preço Calculado</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dashboardData.recent_predictions.slice(0, 50).map((row: any, idx: number) => (
                        <tr key={idx} className={idx % 2 === 0 ? "bg-background" : "bg-card"}>
                          <td className="px-3 py-2">{String(row['mes'] || '')}</td>
                          <td className="px-3 py-2">{String(row['MODAL AJUSTADO'] || '')}</td>
                          <td className="px-3 py-2">{String(row['UNIDADE'] || '')}</td>
                          <td className="px-3 py-2">{String(row['Volume graneis solidos'] || '')}</td>
                          <td className="px-3 py-2">{String(row['Fornecedor'] || '')}</td>
                          <td className="px-3 py-2 font-medium text-green-600">R$ {Number(row['Preco_Previsto'] || 0).toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  )
}
