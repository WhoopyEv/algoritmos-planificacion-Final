"use client"

import type React from "react"

import { Input } from "./input"
import { Bloqueo } from "./bloqueo"

interface ProcesoProps {
  bloqueos: number
  id: number
  tablaDatos: (string | number | number[] | null)[][]
  setTablaDatos: React.Dispatch<React.SetStateAction<(string | number | number[] | null)[][]>>
}

export function Proceso({ bloqueos, id, tablaDatos, setTablaDatos }: ProcesoProps) {
  const addProceso = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    const name = Number.parseInt(e.target.name)
    const newData = [...tablaDatos]

    if (Number.isInteger(Number.parseInt(value))) {
      newData[id][name - 1] = Number.parseInt(value)
    } else {
      newData[id][name - 1] = value
    }
    setTablaDatos(newData)
  }

  return (
    <tr className="bg-slate-900/50 hover:bg-slate-800/50 transition-colors">
      <td className="p-2">
        <Input isNumeric={false} onChange={addProceso} nombre="1" placeholder="Nombre" />
      </td>
      <td className="p-2">
        <Input isNumeric={true} onChange={addProceso} nombre="2" placeholder="0" />
      </td>
      <td className="p-2">
        <Input isNumeric={true} onChange={addProceso} nombre="3" placeholder="0" />
      </td>
      {[...Array(bloqueos)].map((_, index) => (
        <td key={index} className="p-2">
          <Bloqueo numberBlock={index} id={id} tablaDatos={tablaDatos} setTablaDatos={setTablaDatos} />
        </td>
      ))}
    </tr>
  )
}
