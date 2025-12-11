"use client"

import type React from "react"

import { useRef, useState, useEffect } from "react"
import dynamic from "next/dynamic"
import { Play } from "lucide-react"
import { algoritmo, datosTabla, maxValue, normalizar } from "@/lib/utils/transform"
import { options } from "@/lib/utils/graphic-config"
import { setterEstado } from "@/lib/utils/algoritmos"
import { setterEstadoRR } from "@/lib/utils/rr"
import { Descripcion } from "@/components/algorithm/descripcion"
import { Input } from "@/components/algorithm/input"
import { Nav } from "@/components/layout/nav"

const Bar = dynamic(() => import("react-chartjs-2").then((mod) => mod.Bar), {
  ssr: false,
})

const algorithmConfig = {
  FCFS: { color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20" },
  SJF: { color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
  SRTF: { color: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/20" },
  RR: { color: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/20" },
}

export default function GraficoPage() {
  const dataset = useRef<any[]>([[]])
  const estadistica = useRef<any[]>([[]])
  const [quantumInput, setQuantumInput] = useState("")
  const [quantumSubmitted, setQuantumSubmitted] = useState(false)
  const [chartReady, setChartReady] = useState(false)

  useEffect(() => {
    import("chart.js").then((ChartJS) => {
      ChartJS.Chart.register(
        ChartJS.CategoryScale,
        ChartJS.LinearScale,
        ChartJS.BarElement,
        ChartJS.Title,
        ChartJS.Tooltip,
        ChartJS.Legend,
      )
      ChartJS.Chart.defaults.color = "#94a3b8"
      ChartJS.Chart.defaults.borderColor = "#1e293b"
      setChartReady(true)
    })
  }, [])

  const config = algorithmConfig[algoritmo as keyof typeof algorithmConfig] || algorithmConfig["FCFS"]

  let shouldRenderCharts = false

  if (algoritmo !== "" && algoritmo !== "RR") {
    const [output, estadisticas] = setterEstado(datosTabla, algoritmo)
    dataset.current = normalizar(output)
    estadistica.current = estadisticas
    options.scales.x.max = maxValue
    shouldRenderCharts = true
  } else if (algoritmo === "RR") {
    if (quantumSubmitted) {
      const q = Number.parseInt(quantumInput)
      const [output, estadisticas] = setterEstadoRR(datosTabla, q)
      dataset.current = normalizar(output)
      estadistica.current = estadisticas
      options.scales.x.max = maxValue
      shouldRenderCharts = true
    }
  }

  const handleQuantumSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const q = Number.parseInt(quantumInput)
    if (q > 0 && Number.isInteger(q)) {
      setQuantumSubmitted(true)
    } else {
      alert("Por favor ingrese un número entero mayor a 0")
    }
  }

  if (algoritmo === "RR" && !shouldRenderCharts) {
    return (
      <Nav>
        <div className="min-h-screen bg-[#020617] py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
          <div className="max-w-md w-full space-y-8">
            <div
              className={`rounded-2xl border ${config.border} ${config.bg} p-8 text-center relative overflow-hidden shadow-2xl`}
            >
              <div
                className={`w-16 h-16 mx-auto mb-6 rounded-xl bg-purple-500/20 flex items-center justify-center ${config.color}`}
              >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
              </div>

              <h2 className="text-2xl font-bold text-white mb-2">Configuración Round Robin</h2>
              <p className="text-slate-400 mb-8">
                Para iniciar la simulación, es necesario definir el valor del Quantum (tiempo máximo de ejecución por
                turno).
              </p>

              <form onSubmit={handleQuantumSubmit} className="space-y-6">
                <div className="text-left">
                  <label className="block text-sm font-medium text-slate-300 mb-2">Valor del Quantum</label>
                  <Input
                    isNumeric={true}
                    nombre="quantum"
                    placeholder="Ej: 3"
                    onChange={(e) => setQuantumInput(e.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  disabled={!quantumInput}
                  className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-white font-medium transition-all
                                ${
                                  quantumInput
                                    ? "bg-purple-600 hover:bg-purple-500 shadow-lg shadow-purple-500/25"
                                    : "bg-slate-800 text-slate-500 cursor-not-allowed"
                                }`}
                >
                  <Play size={18} />
                  Iniciar Simulación
                </button>
              </form>

              <div
                className={`absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 rounded-full blur-3xl opacity-20 ${config.bg.replace("/10", "/30")}`}
              ></div>
            </div>
          </div>
        </div>
      </Nav>
    )
  }

  return (
    <Nav>
      <div className="min-h-screen bg-[#020617] py-12 px-4 sm:px-6 lg:px-8">
        {shouldRenderCharts && chartReady && (
          <div className="max-w-7xl mx-auto space-y-8">
            <div
              className={`rounded-2xl border ${config.border} ${config.bg} p-8 text-center relative overflow-hidden`}
            >
              <h1 className={`text-3xl font-bold ${config.color} mb-2`}>Resultados: {algoritmo}</h1>
              {algoritmo === "RR" && (
                <div className="flex items-center justify-center gap-3">
                  <p className="text-slate-400">
                    Quantum: <span className="text-white font-mono text-lg">{quantumInput}</span>
                  </p>
                  <button
                    onClick={() => setQuantumSubmitted(false)}
                    className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-2 py-1 rounded transition-colors"
                  >
                    Cambiar
                  </button>
                </div>
              )}
              <div
                className={`absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 rounded-full blur-3xl opacity-20 ${config.bg.replace("/10", "/30")}`}
              ></div>
            </div>

            <div className="bg-[#0f172a] border border-slate-800 rounded-2xl shadow-xl p-6">
              <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
                Diagrama de Gantt
              </h2>
              <div className="space-y-2">
                {dataset.current.length > 0 &&
                  dataset.current.map((value, key) => (
                    <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-3 h-[80px]" key={key}>
                      <Bar options={options} data={value} />
                    </div>
                  ))}
              </div>
            </div>

            <div className="bg-[#0f172a] border border-slate-800 rounded-2xl shadow-xl p-6">
              <Descripcion datosTabla={datosTabla} est={estadistica.current}></Descripcion>
            </div>
          </div>
        )}

        {!shouldRenderCharts && (
          <div className="flex flex-col justify-center items-center min-h-[60vh] text-center">
            <div className="bg-[#0f172a] border border-slate-800 rounded-3xl p-12 shadow-2xl max-w-lg">
              <div className="w-20 h-20 bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-white mb-3">No hay simulación activa</h2>
              <p className="text-slate-400 mb-8">
                Selecciona un algoritmo de planificación en el menú superior para comenzar una nueva simulación.
              </p>
              <div className="flex gap-2 justify-center">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse delay-75"></div>
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse delay-150"></div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Nav>
  )
}
