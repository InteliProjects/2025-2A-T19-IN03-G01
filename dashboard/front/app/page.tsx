"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Upload } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"

export default function ConsultaFrete() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [uploadLoading, setUploadLoading] = useState(false)
  const [prediction, setPrediction] = useState<number | null>(null)
  const [uploadedRecords, setUploadedRecords] = useState<any[] | null>(null)
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    dia: "",
    mes: "",
    ano: "",
    produto: "",
    volume: "",
    unidade: "",
    fornecedor: "",
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setPrediction(null)

    try {
      const response = await fetch("/api/predict-single", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          dia: Number.parseInt(formData.dia),
          mes: Number.parseInt(formData.mes),
          ano: Number.parseInt(formData.ano),
          produto: formData.produto,
          volume: Number.parseFloat(formData.volume),
          unidade: formData.unidade,
          fornecedor: formData.fornecedor,
        }),
      })

      const data = await response.json()

      if (response.ok && typeof data.previsao_valor_cte === "number") {
        setPrediction(data.previsao_valor_cte)
        toast({
          title: "Previsão calculada!",
          description: `Valor estimado: R$ ${data.previsao_valor_cte.toFixed(2)}`,
        })
      } else {
        toast({
          title: "Erro",
          description: data.error || "Erro ao calcular previsão",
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

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploadLoading(true)

    try {
      const formData = new FormData()
      formData.append("file", file)

      const response = await fetch("/api/predict-excel", {
        method: "POST",
        body: formData,
      })

      const data = await response.json()

      if (response.ok) {
        const records = Array.isArray(data.records) ? data.records : Array.isArray(data) ? data : null
        console.log("Upload response data:", data)
        console.log("Records extracted:", records)
        setUploadedRecords(records)
        setDownloadUrl(typeof data.download_url === "string" ? data.download_url : null)
        toast({
          title: "Planilha processada!",
          description: `${records ? records.length : 0} previsões calculadas`,
        })
      } else {
        toast({
          title: "Erro",
          description: data.error || "Erro ao processar planilha",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao enviar planilha",
        variant: "destructive",
      })
    } finally {
      setUploadLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="Logo" className="h-12 w-auto" />
          </div>
          <nav className="flex gap-8">
            <Link href="/dashboard" className="text-base font-medium text-[#005A7D] hover:underline">
              Dashboard
            </Link>
            <Link href="/" className="text-base font-medium text-[#005A7D] hover:underline">
              Consulta de Frete
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        <h1 className="mb-10 text-center text-3xl font-bold uppercase tracking-wide text-[#005A7D]">
          Previsão Valor do Frete
        </h1>

        <Card className="mx-auto max-w-5xl">
          <CardContent className="p-10">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Row 1: Dia, Mês, Ano */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="dia" className="text-[#005A7D] text-base">
                    Dia
                  </Label>
                  <Select value={formData.dia} onValueChange={(value) => handleInputChange("dia", value)}>
                    <SelectTrigger id="dia" className="h-11 text-base">
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                        <SelectItem key={day} value={day.toString()}>
                          {day}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="mes" className="text-[#005A7D] text-base">
                    Mês
                  </Label>
                  <Select value={formData.mes} onValueChange={(value) => handleInputChange("mes", value)}>
                    <SelectTrigger id="mes" className="h-11 text-base">
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      {Array.from({ length: 12 }, (_, i) => i + 1).map((month) => (
                        <SelectItem key={month} value={month.toString()}>
                          {month}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="ano" className="text-[#005A7D] text-base">
                    Ano
                  </Label>
                  <Select value={formData.ano} onValueChange={(value) => handleInputChange("ano", value)}>
                    <SelectTrigger id="ano" className="h-11 text-base">
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      {Array.from({ length: 11 }, (_, i) => 2025 + i).map((year) => (
                        <SelectItem key={year} value={year.toString()}>
                          {year}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Row 2: Produto, Unidade, Volume */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="produto" className="text-[#005A7D] text-base">
                    Produto
                  </Label>
                  <Select value={formData.produto} onValueChange={(value) => handleInputChange("produto", value)}>
                    <SelectTrigger id="produto" className="h-11 text-base">
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="calcario">Calcário</SelectItem>
                      <SelectItem value="gesso">Gesso</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="unidade" className="text-[#005A7D] text-base">
                    Unidade (destino)
                  </Label>
                  <Input
                    id="unidade"
                    type="text"
                    placeholder="Ex: UAL"
                    value={formData.unidade}
                    onChange={(e) => handleInputChange("unidade", e.target.value)}
                    className="h-11 text-base"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="volume" className="text-[#005A7D] text-base">
                    Volume (kg)
                  </Label>
                  <Input
                    id="volume"
                    type="number"
                    step="0.01"
                    placeholder="Ex: 1000"
                    value={formData.volume}
                    onChange={(e) => handleInputChange("volume", e.target.value)}
                    className="h-11 text-base"
                  />
                </div>
              </div>

              {/* Row 3: Fornecedor */}
              <div className="space-y-2">
                <Label htmlFor="fornecedor" className="text-[#005A7D] text-base">
                  Fornecedor
                </Label>
                <Input
                  id="fornecedor"
                  type="text"
                  placeholder="Nome do fornecedor"
                  value={formData.fornecedor}
                  onChange={(e) => handleInputChange("fornecedor", e.target.value)}
                  className="w-full h-11 text-base"
                />
              </div>

              {/* Submit Button */}
              <Button type="submit" className="w-full bg-[#005A7D] hover:bg-[#004A6B] py-3 text-base" disabled={loading}>
                {loading ? "Calculando..." : "Calcular Previsão"}
              </Button>

              {/* Prediction Result */}
              {typeof prediction === "number" && (
                <div className="rounded-lg bg-green-50 p-4 text-center">
                  <p className="text-sm text-green-800">Valor Previsto do Frete:</p>
                  <p className="text-2xl font-bold text-green-900">R$ {prediction.toFixed(2)}</p>
                </div>
              )}
            </form>

            {/* File Upload Section */}
              <div className="mt-10 border-t border-border pt-8">
              <div className="flex items-center justify-between">
                <div>
                    <h3 className="font-semibold text-[#005A7D] text-lg">Enviar planilha</h3>
                    <p className="text-base text-muted-foreground">
                    Faça upload de um arquivo Excel para múltiplas previsões
                  </p>
                </div>
                <div>
                  <input
                    type="file"
                    id="file-upload"
                    accept=".xlsx,.xls"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => document.getElementById("file-upload")?.click()}
                    disabled={uploadLoading}
                    className="border-[#005A7D] text-[#005A7D] hover:bg-[#005A7D] hover:text-white text-base py-2.5 px-5"
                  >
                    <Upload className="mr-2 h-4 w-4" />
                    {uploadLoading ? "Enviando..." : "Enviar"}
                  </Button>
                </div>
              </div>

              {uploadedRecords && uploadedRecords.length > 0 && (
                <div className="mt-6">
                  {console.log("Showing table with records:", uploadedRecords.length)}
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="font-semibold text-[#005A7D]">Resultados</h3>
                    {downloadUrl && (
                      <Button asChild variant="outline" className="border-[#005A7D] text-[#005A7D] hover:bg-[#005A7D] hover:text-white">
                        <a href={`http://localhost:8000${downloadUrl}`} target="_blank" rel="noreferrer">
                          Baixar CSV
                        </a>
                      </Button>
                    )}
                  </div>
                  <div className="overflow-auto rounded border">
                    <table className="min-w-full text-base">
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
                        {uploadedRecords.slice(0, 50).map((row, idx) => (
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
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
