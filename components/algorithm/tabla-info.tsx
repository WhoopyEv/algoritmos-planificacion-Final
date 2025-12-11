"use client"

import React from "react"

import { cantidadBloqueos } from "@/lib/utils/transform"

interface TablaInfoProps {
  data: (string | number | number[] | null)[][]
}

export function TablaInfo({ data }: TablaInfoProps) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-slate-800/50 text-slate-300 border-b border-slate-700">
            <th className="px-4 py-3 text-left font-medium">Proceso</th>
            <th className="px-4 py-3 text-center font-medium">Instante de llegada li</th>
            <th className="px-4 py-3 text-center font-medium">Ejecución t</th>
            {[...Array(cantidadBloqueos.cant)].map((_, index) => (
              <React.Fragment key={index}>
                <th className="px-4 py-3 text-center font-medium border-l border-slate-700" colSpan={2}>
                  Bloqueo
                </th>
              </React.Fragment>
            ))}
          </tr>
          <tr className="bg-slate-800/30 text-slate-400 border-b border-slate-700">
            <th className="px-4 py-2"></th>
            <th className="px-4 py-2"></th>
            <th className="px-4 py-2"></th>
            {[...Array(cantidadBloqueos.cant)].map((_, index) => (
              <React.Fragment key={index}>
                <th className="px-4 py-2 text-center text-xs border-l border-slate-700">inicio</th>
                <th className="px-4 py-2 text-center text-xs">duración</th>
              </React.Fragment>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800">
          {data.map((row, rowIndex) => (
            <tr key={rowIndex} className="bg-slate-900/50 hover:bg-slate-800/50 transition-colors">
              {row.map((valor, index) =>
                !Array.isArray(valor) ? (
                  <td
                    className={`px-4 py-3 ${index === 0 ? "text-left font-medium text-white" : "text-center text-slate-300"}`}
                    key={index}
                  >
                    {valor}
                  </td>
                ) : (
                  (valor as number[]).map((bloqueo, bIndex) => (
                    <td className="px-4 py-3 text-center text-slate-300" key={`${index}-${bIndex}`}>
                      {bloqueo}
                    </td>
                  ))
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
