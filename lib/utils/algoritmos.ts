class Proceso {
  nombre: string
  llegada: number
  ejecucion: number
  cantidadBloqueos: number
  bloqueos: number[][]
  ejecutado: number
  tiempoBloqueo: number
  estado: string

  constructor(nombre: string, llegada: number, ejecucion: number, cantidadBloqueos: number, bloqueos: number[][]) {
    this.nombre = nombre
    this.llegada = llegada
    this.ejecucion = ejecucion
    this.cantidadBloqueos = cantidadBloqueos
    this.bloqueos = bloqueos
    this.ejecutado = 0
    this.tiempoBloqueo = 0
    this.estado = "Nuevo"
  }
}

type TablaInstruccion = (string | number | number[] | null)[]
type TablaSalida = { nombre: string; arr: (number | string)[] }
type Estadistica = (string | number)[]

export const setterEstado = (
  tablaInstrucciones: TablaInstruccion[],
  Algoritmo: string,
): [TablaSalida[], Estadistica[]] => {
  if (Algoritmo !== "") {
    return AlgoritmosPlanificacion(tablaInstrucciones, Algoritmo)
  }
  return [[], []]
}

function AlgoritmosPlanificacion(
  tablaInstrucciones: TablaInstruccion[],
  Algoritmo: string,
): [TablaSalida[], Estadistica[]] {
  const listaProcesos: Proceso[] = []
  const tablaSalida: TablaSalida[] = []
  const estadistica: Estadistica[] = []

  tablaInstrucciones.forEach((p) => {
    let numeroDeBloqueos = p.length - 3
    const arrayBloqueos: number[][] = []
    if (numeroDeBloqueos > 0) {
      for (let i = 3; i < p.length; i++) {
        if (p[i] !== null && Array.isArray(p[i])) {
          arrayBloqueos.push(p[i] as number[])
        } else {
          numeroDeBloqueos--
        }
      }
    }
    listaProcesos.push(new Proceso(p[0] as string, p[1] as number, p[2] as number, numeroDeBloqueos, arrayBloqueos))
    tablaSalida.push({ nombre: p[0] as string, arr: [] })
  })

  const getProcesoSiguiente = (): Proceso | undefined => {
    const procesosEspera = listaProcesos.filter((p) => p.estado === "En espera")
    switch (Algoritmo) {
      case "FCFS":
        return procesosEspera[0]
      case "SRTF":
        procesosEspera.sort((a, b) => {
          const diferenciaA = a.ejecucion - a.ejecutado
          const diferenciaB = b.ejecucion - b.ejecutado
          return diferenciaA - diferenciaB
        })
        return procesosEspera[0]
      case "SJF":
        procesosEspera.sort((a, b) => a.ejecucion - b.ejecucion)
        return procesosEspera[0]
      default:
        return undefined
    }
  }

  const agregarColumnaTabla = () => {
    listaProcesos.forEach((p) => {
      const filaTabla = tablaSalida.find((f) => f.nombre === p.nombre)
      if (!filaTabla) return

      switch (p.estado) {
        case "Nuevo":
          filaTabla.arr.push(0)
          break
        case "En espera":
          filaTabla.arr.push("EE")
          break
        case "Ejecucion":
          filaTabla.arr.push("E")
          break
        case "Bloqueado":
          filaTabla.arr.push("B")
          break
        default:
          break
      }
    })
  }

  const tablaEstadisticas = () => {
    tablaSalida.forEach((p) => {
      let ejecucion = 0
      let bloqueo = 0
      let enEspera = 0
      let inicio = 0
      const instateFin = p.arr.length
      let tiempoRespuesta = 0

      let ejecucionEncontrada = false

      p.arr.forEach((a) => {
        if (a === "E") {
          ejecucion++
          ejecucionEncontrada = true
        }
        if (a === "EE") {
          enEspera++
        }
        if (a === "B") {
          bloqueo++
        }
        if (a === 0) {
          inicio++
        }
        if (a === "EE" && !ejecucionEncontrada) {
          tiempoRespuesta++
        }
      })
      const retorno = instateFin - inicio
      const timepoPerdido = retorno - ejecucion
      const penalidad = (retorno / ejecucion).toFixed(2)
      estadistica.push([
        p.nombre,
        retorno,
        timepoPerdido,
        enEspera,
        penalidad,
        tiempoRespuesta,
        ejecucion,
        bloqueo,
        instateFin,
      ])
    })
    return estadistica
  }

  let procesoActual: Proceso | undefined = listaProcesos[0]
  procesoActual.estado = "Ejecucion"
  let cicloReloj = 0

  while (listaProcesos.filter((p) => p.estado !== "Terminado").length > 0) {
    listaProcesos.forEach((p) => {
      if (p.llegada === cicloReloj && p.estado === "Nuevo") {
        p.estado = "En espera"
      }
    })

    if (procesoActual) {
      procesoActual.estado = "Ejecucion"
    }

    agregarColumnaTabla()

    const procesosBloqueados = listaProcesos.filter((p) => p.estado === "Bloqueado")
    procesosBloqueados.forEach((pb) => {
      pb.tiempoBloqueo = pb.tiempoBloqueo - 1
      if (pb.tiempoBloqueo === 0) {
        pb.estado = "En espera"
      }
    })

    if (procesoActual) {
      procesoActual.ejecutado++
      if (procesoActual.cantidadBloqueos > 0) {
        if (procesoActual.ejecutado === procesoActual.bloqueos[0][0]) {
          procesoActual.estado = "Bloqueado"
          procesoActual.tiempoBloqueo = procesoActual.bloqueos[0][1]
          procesoActual.cantidadBloqueos--
          procesoActual.bloqueos.shift()
          procesoActual = getProcesoSiguiente()
          if (procesoActual) {
            procesoActual.estado = "Ejecucion"
          }
        }
      }
    }

    if (procesoActual && procesoActual.ejecutado === procesoActual.ejecucion) {
      procesoActual.estado = "Terminado"
      procesoActual = getProcesoSiguiente()
    }

    cicloReloj++

    if (!procesoActual) {
      procesoActual = getProcesoSiguiente()
      if (procesoActual) {
        procesoActual.estado = "Ejecucion"
      }
    }
  }
  tablaEstadisticas()
  return [tablaSalida, estadistica]
}
