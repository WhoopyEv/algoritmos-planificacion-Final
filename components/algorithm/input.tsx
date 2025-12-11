"use client"

import type React from "react"

interface InputProps {
  isNumeric: boolean
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  nombre: string
  placeholder: string
}

export function Input({ isNumeric, onChange, nombre, placeholder }: InputProps) {
  const baseClasses =
    "w-full h-10 bg-slate-950 border border-slate-700 rounded-lg text-center text-slate-200 placeholder-slate-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all text-sm font-medium"

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (isNumeric) {
      if (e.key === "-" || e.key === "e" || e.key === "+") {
        e.preventDefault()
      }
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isNumeric) {
      const value = e.target.value
      if (value !== "" && Number.parseFloat(value) < 0) {
        return
      }
    }
    onChange(e)
  }

  return (
    <div className="w-full">
      {isNumeric ? (
        <input
          type="number"
          name={nombre}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className={baseClasses}
          min="0"
          step="1"
        />
      ) : (
        <input
          type="text"
          name={nombre}
          onChange={onChange}
          placeholder={placeholder}
          className={baseClasses}
          autoComplete="off"
        />
      )}
    </div>
  )
}
