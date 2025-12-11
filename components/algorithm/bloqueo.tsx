"use client"

import type React from "react"

import { Input } from "./input"

interface BloqueoProps {
  id: number
  numberBlock: number
  tablaDatos: (string | number | number[] | null)[][]
  setTablaDatos: React.Dispatch<React.SetStateAction<(string | number | number[] | null)[][]>>
}

export function Bloqueo({ id, numberBlock, tablaDatos, setTablaDatos }: BloqueoProps) {
  const addBloqueo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const posicion = Number.parseInt(e.target.name)
    const newData = [...tablaDatos]
    const bloqueoIndex = numberBlock + 3

    if (!Array.isArray(newData[id][bloqueoIndex])) {
      newData[id][bloqueoIndex] = [null, null]
    }
    ;(newData[id][bloqueoIndex] as number[])[posicion] = Number.parseInt(e.target.value)
    setTablaDatos(newData)
  }

  return (
    <div className="flex">
      <Input isNumeric={true} onChange={addBloqueo} nombre="0" placeholder="llegada" />
      <Input isNumeric={true} onChange={addBloqueo} nombre="1" placeholder="duración" />
    </div>
  )
}
