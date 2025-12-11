"use client"

import Link from "next/link"
import { Clock, Zap, Hourglass, Repeat, ArrowRight, Cpu } from "lucide-react"

const colorStyles = {
  blue: {
    gradient: "from-blue-500/10",
    iconBg: "bg-blue-500/10",
    iconText: "text-blue-500",
    iconRing: "ring-blue-500/20",
    hoverBg: "group-hover:bg-blue-500",
    hoverBorder: "group-hover:border-blue-500/30",
    titleHover: "group-hover:text-blue-400",
    buttonBg: "bg-blue-500/10",
    buttonText: "text-blue-400",
    buttonBorder: "border-blue-500/20",
    buttonHoverBg: "group-hover:bg-blue-500",
    buttonHoverBorder: "group-hover:border-blue-500",
  },
  emerald: {
    gradient: "from-emerald-500/10",
    iconBg: "bg-emerald-500/10",
    iconText: "text-emerald-500",
    iconRing: "ring-emerald-500/20",
    hoverBg: "group-hover:bg-emerald-500",
    hoverBorder: "group-hover:border-emerald-500/30",
    titleHover: "group-hover:text-emerald-400",
    buttonBg: "bg-emerald-500/10",
    buttonText: "text-emerald-400",
    buttonBorder: "border-emerald-500/20",
    buttonHoverBg: "group-hover:bg-emerald-500",
    buttonHoverBorder: "group-hover:border-emerald-500",
  },
  orange: {
    gradient: "from-orange-500/10",
    iconBg: "bg-orange-500/10",
    iconText: "text-orange-500",
    iconRing: "ring-orange-500/20",
    hoverBg: "group-hover:bg-orange-500",
    hoverBorder: "group-hover:border-orange-500/30",
    titleHover: "group-hover:text-orange-400",
    buttonBg: "bg-orange-500/10",
    buttonText: "text-orange-400",
    buttonBorder: "border-orange-500/20",
    buttonHoverBg: "group-hover:bg-orange-500",
    buttonHoverBorder: "group-hover:border-orange-500",
  },
  purple: {
    gradient: "from-purple-500/10",
    iconBg: "bg-purple-500/10",
    iconText: "text-purple-500",
    iconRing: "ring-purple-500/20",
    hoverBg: "group-hover:bg-purple-500",
    hoverBorder: "group-hover:border-purple-500/30",
    titleHover: "group-hover:text-purple-400",
    buttonBg: "bg-purple-500/10",
    buttonText: "text-purple-400",
    buttonBorder: "border-purple-500/20",
    buttonHoverBg: "group-hover:bg-purple-500",
    buttonHoverBorder: "group-hover:border-purple-500",
  },
}

const algorithms = [
  {
    id: "fcfs",
    title: "FCFS",
    fullName: "First Come First Served",
    description:
      "El proceso que llega primero es el primero en ser atendido. Es el algoritmo más simple, justo en orden de llegada.",
    icon: <Clock size={24} />,
    colorKey: "blue",
    path: "/fcfs",
  },
  {
    id: "sjf",
    title: "SJF",
    fullName: "Shortest Job First",
    description:
      "Prioriza los procesos con menor tiempo de ejecución (ráfaga). Optimiza el tiempo promedio de espera pero requiere conocer la duración del proceso.",
    icon: <Zap size={24} />,
    colorKey: "emerald",
    path: "/sjf",
  },
  {
    id: "srtf",
    title: "SRTF",
    fullName: "Shortest Remaining Time First",
    description:
      "Versión apropiativa (preemptive) de SJF. Si llega un proceso con menor tiempo restante que el actual, se apropia de la CPU inmediatamente.",
    icon: <Hourglass size={24} />,
    colorKey: "orange",
    path: "/srtf",
  },
  {
    id: "rr",
    title: "Round Robin",
    fullName: "Round Robin",
    description:
      "Asigna a cada proceso un tiempo límite de ejecución (quantum). Es el más justo para sistemas de tiempo compartido.",
    icon: <Repeat size={24} />,
    colorKey: "purple",
    path: "/rr",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-full w-full bg-slate-950 text-slate-200 selection:bg-blue-500/30 pb-12">
      <div className="relative overflow-hidden pt-12 pb-12 lg:pt-20 lg:pb-16">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/80 border border-slate-800 text-sm text-slate-400 mb-6 backdrop-blur-sm">
            <Cpu size={14} className="text-blue-500" />
            <span>Simulador Proyecto Final de SO</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Algoritmos de{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
              Planificación
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Explora y comprende los diferentes algoritmos de planificación de procesos mediante simulaciones
            interactivas y visualizaciones en tiempo real.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex items-center gap-4 mb-8 max-w-5xl mx-auto">
          <div className="h-px flex-1 bg-slate-800" />
          <h2 className="text-xl font-semibold text-white">Selecciona un Algoritmo</h2>
          <div className="h-px flex-1 bg-slate-800" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {algorithms.map((algo) => {
            const styles = colorStyles[algo.colorKey as keyof typeof colorStyles]

            return (
              <Link
                key={algo.id}
                href={algo.path}
                className="group relative flex flex-col bg-slate-900/50 border border-slate-800 rounded-2xl p-6 hover:border-slate-700 transition-all duration-300 hover:shadow-2xl hover:shadow-black/50 hover:-translate-y-1 overflow-hidden backdrop-blur-sm"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${styles.gradient} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                />

                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={`p-3 rounded-xl ${styles.iconBg} ${styles.iconText} ring-1 ${styles.iconRing} ${styles.hoverBg} group-hover:text-white transition-colors duration-300`}
                    >
                      {algo.icon}
                    </div>
                    <span
                      className={`text-xs font-bold px-2 py-1 rounded bg-slate-800 text-slate-400 border border-slate-700 ${styles.hoverBorder} transition-colors`}
                    >
                      {algo.title}
                    </span>
                  </div>

                  <h3 className={`text-xl font-bold text-white mb-2 ${styles.titleHover} transition-colors`}>
                    {algo.fullName}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">{algo.description}</p>

                  <div
                    className={`mt-auto flex items-center justify-center w-full py-3 rounded-lg ${styles.buttonBg} ${styles.buttonText} font-medium border ${styles.buttonBorder} ${styles.buttonHoverBg} group-hover:text-white ${styles.buttonHoverBorder} transition-all duration-300`}
                  >
                    <span className="mr-2">Explorar</span>
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
