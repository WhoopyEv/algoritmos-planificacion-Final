"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Repeat } from "lucide-react"
import { TablaDatos } from "@/components/algorithm/tabla-datos"
import { setDatos, setAlgoritmo, isValidTable, cargarDatos, cantidadBloqueos } from "@/lib/utils/transform"

const algorithmConfig = {
  name: "Round Robin",
  description: "Asigna un tiempo fijo (quantum) a cada proceso de forma cíclica.",
  icon: <Repeat className="w-12 h-12" />,
  color: "text-purple-400",
  bg: "bg-purple-500/10",
  border: "border-purple-500/20",
}

export default function RRPage() {
  const [tablaDatos, setTablaDatos] = useState<(string | number | number[] | null)[][]>([
    [null, null, null, [null, null]],
  ])
  const [mensaje, setMensaje] = useState("")
  const router = useRouter()

  const clicked = () => {
    setDatos(tablaDatos)
    setAlgoritmo("RR")
  }

  const validationResult = useMemo(() => {
    return isValidTable(tablaDatos)
  }, [tablaDatos])

  const [valides, mensajeValidation] = validationResult

  const checked = () => {
    setMensaje(mensajeValidation)

    if (valides) {
      return (
        <Link href="/grafico" className="w-full">
          <button
            onClick={clicked}
            className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg shadow-green-900/20 flex items-center justify-center gap-3 group"
          >
            <span className="text-lg">Ejecutar</span>
            <svg
              className="w-6 h-6 group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </Link>
      )
    } else {
      return (
        <div className="w-full bg-red-500/10 border border-red-500/20 rounded-xl p-4 flex items-start gap-3">
          <svg className="w-6 h-6 text-red-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
          <div>
            <h4 className="text-red-400 font-semibold">Verifique la Tabla de Procesos</h4>
            <p className="text-red-300/80 text-sm mt-1">{mensajeValidation}</p>
          </div>
        </div>
      )
    }
  }

  const datos_one = () => {
    setAlgoritmo("RR")
    const tablaInstrucciones: (string | number | number[] | null)[][] = [
      ["Notepad", 0, 9, [4, 3], [6, 2]],
      ["Word", 1, 4, [2, 6], null],
      ["Excel", 3, 14, [1, 4], [7, 2]],
      ["AutoCAD", 5, 11, [2, 4], [3, 13]],
      ["Calculadora", 9, 12, [4, 12], null],
      ["Doom", 12, 10, [5, 4], [6, 3]],
      ["Spotify", 12, 7, [4, 3], null],
      ["VS Code", 14, 11, null, null],
    ]
    cargarDatos(tablaInstrucciones)
    setTablaDatos(tablaInstrucciones)
    cantidadBloqueos.cant = 2
    router.push("/grafico")
  }

  const datos_two = () => {
    setAlgoritmo("RR")
    const tablaInstrucciones: (string | number | number[] | null)[][] = [
      ["Doom", 1, 9, [1, 4]],
      ["Calculadora", 2, 8, [5, 2]],
      ["Spotify", 4, 4, null],
      ["VS Code", 6, 10, [2, 5]],
      ["Excel", 6, 3, null],
    ]
    cargarDatos(tablaInstrucciones)
    setTablaDatos(tablaInstrucciones)
    cantidadBloqueos.cant = 1
    router.push("/grafico")
  }

  const datos_three = () => {
    setAlgoritmo("RR")
    const tablaInstrucciones: (string | number | number[] | null)[][] = [
      ["A", 0, 6, [3, 2]],
      ["B", 1, 8, [1, 3]],
      ["C", 2, 7, [5, 1]],
      ["D", 4, 3, null],
      ["E", 6, 9, [2, 4]],
      ["F", 6, 2, null],
    ]
    cargarDatos(tablaInstrucciones)
    setTablaDatos(tablaInstrucciones)
    cantidadBloqueos.cant = 1
    router.push("/grafico")
  }

  return (
    <div className="min-h-screen bg-[#020617] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col space-y-24">
        <div
          className={`relative overflow-hidden rounded-2xl border ${algorithmConfig.border} ${algorithmConfig.bg} p-8 md:p-12 transition-all duration-300`}
        >
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-6">
            <div
              className={`p-4 rounded-2xl bg-black/20 backdrop-blur-sm border ${algorithmConfig.border} ${algorithmConfig.color}`}
            >
              {algorithmConfig.icon}
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-3 text-white tracking-tight">{algorithmConfig.name}</h1>
              <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">{algorithmConfig.description}</p>
            </div>
          </div>
          <div
            className={`absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 rounded-full blur-3xl opacity-20 ${algorithmConfig.bg.replace("/10", "/30")}`}
          ></div>
        </div>

        <div className="bg-[#0f172a] border border-slate-800 rounded-2xl shadow-xl p-6">
          <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-4">Casos de Prueba</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={datos_one}
              className="w-full text-left px-4 py-3 rounded-lg bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 text-slate-300 hover:text-white transition-all duration-200 flex items-center justify-between group"
            >
              <span>Primer Ejemplo</span>
              <span className="text-xs bg-slate-700 px-2 py-1 rounded text-slate-400 group-hover:text-white">
                8 Procesos
              </span>
            </button>
            <button
              onClick={datos_two}
              className="w-full text-left px-4 py-3 rounded-lg bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 text-slate-300 hover:text-white transition-all duration-200 flex items-center justify-between group"
            >
              <span>Segundo Ejemplo</span>
              <span className="text-xs bg-slate-700 px-2 py-1 rounded text-slate-400 group-hover:text-white">
                5 Procesos
              </span>
            </button>
            <button
              onClick={datos_three}
              className="w-full text-left px-4 py-3 rounded-lg bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 text-slate-300 hover:text-white transition-all duration-200 flex items-center justify-between group"
            >
              <span>Tercer Ejemplo</span>
              <span className="text-xs bg-slate-700 px-2 py-1 rounded text-slate-400 group-hover:text-white">
                6 Procesos
              </span>
            </button>
          </div>
        </div>

        <div className="bg-[#0f172a] border border-slate-800 rounded-2xl shadow-xl overflow-hidden mb-8">
          <div className="p-6 border-b border-slate-800 flex items-center gap-3">
            <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
              />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <h2 className="text-xl font-semibold text-white">Configuración de Procesos</h2>
          </div>
          <div className="p-6">
            <TablaDatos tablaDatos={tablaDatos} setTablaDatos={setTablaDatos} />
          </div>
        </div>

        <div className="bg-[#0f172a] border border-slate-800 rounded-2xl shadow-xl p-6 mb-8">
          <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-4">Acciones</h3>
          {valides ? (
            <Link href="/grafico" className="w-full">
              <button
                onClick={clicked}
                className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg shadow-green-900/20 flex items-center justify-center gap-3 group"
              >
                <span className="text-lg">Ejecutar</span>
                <svg
                  className="w-6 h-6 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </Link>
          ) : (
            <div className="w-full bg-red-500/10 border border-red-500/20 rounded-xl p-4 flex items-start gap-3">
              <svg
                className="w-6 h-6 text-red-500 shrink-0 mt-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
              <div>
                <h4 className="text-red-400 font-semibold">Verifique la Tabla de Procesos</h4>
                <p className="text-red-300/80 text-sm mt-1">{mensajeValidation}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
