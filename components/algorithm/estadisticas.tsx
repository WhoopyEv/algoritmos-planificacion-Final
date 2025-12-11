"use client"

interface EstadisticasProps {
  data: (string | number)[][]
}

export function Estadisticas({ data }: EstadisticasProps) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-slate-800/50 text-slate-300 border-b border-slate-700">
            <th className="px-4 py-3 text-left font-medium">Proceso</th>
            <th className="px-4 py-3 text-center font-medium">Ejecución t</th>
            <th className="px-4 py-3 text-center font-medium">Espera</th>
            <th className="px-4 py-3 text-center font-medium">Bloqueo</th>
            <th className="px-4 py-3 text-center font-medium">Instante fin If</th>
            <th className="px-4 py-3 text-center font-medium">
              Retorno
              <br />
              <span className="text-xs font-normal text-slate-400">T = If - Il</span>
            </th>
            <th className="px-4 py-3 text-center font-medium">
              Tiempo perdido
              <br />
              <span className="text-xs font-normal text-slate-400">T - t</span>
            </th>
            <th className="px-4 py-3 text-center font-medium">
              Penalidad
              <br />
              <span className="text-xs font-normal text-slate-400">tp = T/t</span>
            </th>
            <th className="px-4 py-3 text-center font-medium">
              Tiempo respuesta
              <br />
              <span className="text-xs font-normal text-slate-400">tr</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800">
          {data.map((row, index) => (
            <tr key={index} className="bg-slate-900/50 hover:bg-slate-800/50 transition-colors">
              <td className="px-4 py-3 text-left font-medium text-white">{row[0]}</td>
              <td className="px-4 py-3 text-center text-slate-300">{row[6]}</td>
              <td className="px-4 py-3 text-center text-slate-300">{row[3]}</td>
              <td className="px-4 py-3 text-center text-slate-300">{row[7]}</td>
              <td className="px-4 py-3 text-center text-slate-300">{row[8]}</td>
              <td className="px-4 py-3 text-center text-slate-300">{row[1]}</td>
              <td className="px-4 py-3 text-center text-slate-300">{row[2]}</td>
              <td className="px-4 py-3 text-center text-slate-300">{row[4]}</td>
              <td className="px-4 py-3 text-center text-slate-300">{row[5]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
