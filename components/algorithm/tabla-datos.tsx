"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Proceso } from "./proceso"
import { cantidadBloqueos } from "@/lib/utils/transform"

interface TablaProps {
  tablaDatos: (string | number | number[] | null)[][]
  setTablaDatos: React.Dispatch<React.SetStateAction<(string | number | number[] | null)[][]>>
}

export function TablaDatos({ tablaDatos, setTablaDatos }: TablaProps) {
  const [cantProcesos, setCantProcesos] = useState(1)
  const [cantBloqueos, setCantBloqueos] = useState(1)

  useEffect(() => {
    cantidadBloqueos.cant = cantBloqueos
  }, [cantBloqueos])

  const addProceso = () => {
    setCantProcesos(cantProcesos + 1)
    const newRow = [null, null, null]
    for (let index = 0; index < cantBloqueos; index++) {
      newRow.push([null, null])
    }
    setTablaDatos([...tablaDatos, newRow])
  }

  const removeProceso = () => {
    if (cantProcesos > 1) {
      setCantProcesos(cantProcesos - 1)
      setTablaDatos(tablaDatos.slice(0, -1))
    }
  }

  const addBloqueo = () => {
    setCantBloqueos(cantBloqueos + 1)
    const newData = tablaDatos.map((row) => [...row, [null, null]])
    setTablaDatos(newData)
  }

  const removeBloqueo = () => {
    if (cantBloqueos > 1) {
      setCantBloqueos(cantBloqueos - 1)
      const newData = tablaDatos.map((row) => row.slice(0, -1))
      setTablaDatos(newData)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="overflow-x-auto rounded-xl border border-slate-700">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-slate-800/50 text-slate-300 border-b border-slate-700">
              <th className="px-4 py-3 text-left font-medium">Nombre</th>
              <th className="px-4 py-3 text-center font-medium">Llegada</th>
              <th className="px-4 py-3 text-center font-medium">Duración</th>
              {[...Array(cantBloqueos)].map((_, index) => (
                <th key={index} className="px-4 py-3 text-center font-medium text-slate-400">
                  Bloqueo {index + 1}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {[...Array(cantProcesos)].map((_, index) => (
              <Proceso
                key={index}
                id={index}
                bloqueos={cantBloqueos}
                tablaDatos={tablaDatos}
                setTablaDatos={setTablaDatos}
              />
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
            Procesos
          </h3>
          <div className="flex gap-2">
            <button
              onClick={addProceso}
              className="flex-1 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 border border-blue-500/30 py-2 px-3 rounded-lg text-sm font-medium transition-colors"
            >
              + Agregar
            </button>
            <button
              onClick={removeProceso}
              className="flex-1 bg-red-600/10 hover:bg-red-600/20 text-red-400 border border-red-500/30 py-2 px-3 rounded-lg text-sm font-medium transition-colors"
            >
              - Eliminar
            </button>
          </div>
        </div>

        <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
            Bloqueos
          </h3>
          <div className="flex gap-2">
            <button
              onClick={addBloqueo}
              className="flex-1 bg-purple-600/20 hover:bg-purple-600/30 text-purple-400 border border-purple-500/30 py-2 px-3 rounded-lg text-sm font-medium transition-colors"
            >
              + Agregar
            </button>
            <button
              onClick={removeBloqueo}
              className="flex-1 bg-red-600/10 hover:bg-red-600/20 text-red-400 border border-red-500/30 py-2 px-3 rounded-lg text-sm font-medium transition-colors"
            >
              - Eliminar
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
