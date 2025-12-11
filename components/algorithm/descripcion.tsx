"use client"

import { useState } from "react"
import { Estadisticas } from "./estadisticas"
import { TablaInfo } from "./tabla-info"

interface DescripcionProps {
  datosTabla: (string | number | number[] | null)[][]
  est: (string | number)[][]
}

export function Descripcion({ datosTabla, est }: DescripcionProps) {
  const [cambio, setCambio] = useState(true)

  const cambiarEstado = () => {
    setCambio(!cambio)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-6">
        <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-800">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
            {cambio ? "Estadísticas de Ejecución" : "Tabla de Procesos"}
          </h3>

          {cambio && <Estadisticas data={est} />}
          {!cambio && <TablaInfo data={datosTabla} />}
        </div>

        <div className="flex justify-center">
          <button
            onClick={cambiarEstado}
            className="min-w-[200px] bg-slate-700 hover:bg-slate-600 text-slate-200 border border-slate-600 py-2.5 px-5 rounded-xl font-medium transition-all duration-200 active:scale-95"
          >
            {cambio ? "Ver Tabla de Procesos" : "Ver Estadísticas"}
          </button>
        </div>
      </div>
    </div>
  )
}
