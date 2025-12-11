"use client"

import type React from "react"

import Link from "next/link"
import { usePathname } from "next/navigation"

export function Nav({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  const isActive = (path: string) => {
    return pathname === path
      ? "bg-slate-800 text-white border-slate-600"
      : "text-slate-400 hover:text-white hover:bg-slate-800/50 border-transparent"
  }

  return (
    <div className="min-h-screen bg-[#020617] flex flex-col">
      <nav className="sticky top-0 z-50 w-full border-b border-slate-800 bg-[#020617]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"
                  />
                </svg>
              </div>
              <Link href="/" className="text-xl font-bold text-white tracking-tight">
                Simulador<span className="text-blue-500">SO</span>
              </Link>
            </div>

            <div className="hidden md:block">
              <div className="flex items-center space-x-2">
                <Link
                  href="/fcfs"
                  className={`px-3 py-2 rounded-md text-sm font-medium border transition-all ${isActive("/fcfs")}`}
                >
                  FCFS
                </Link>
                <Link
                  href="/sjf"
                  className={`px-3 py-2 rounded-md text-sm font-medium border transition-all ${isActive("/sjf")}`}
                >
                  SJF
                </Link>
                <Link
                  href="/srtf"
                  className={`px-3 py-2 rounded-md text-sm font-medium border transition-all ${isActive("/srtf")}`}
                >
                  SRTF
                </Link>
                <Link
                  href="/rr"
                  className={`px-3 py-2 rounded-md text-sm font-medium border transition-all ${isActive("/rr")}`}
                >
                  Round Robin
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1">{children}</main>
    </div>
  )
}
