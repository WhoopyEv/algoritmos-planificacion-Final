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

class Cola {
  items: Proceso[]

  constructor() {
    this.items = []
  }

  encolar(elemento: Proceso) {
    this.items.push(elemento)
  }

  desencolar(): Proceso | null {
    if (this.estaVacia()) {
      return null
    }
    return this.items.shift()!
  }

  estaVacia(): boolean {
    return this.items.length === 0
  }

  contiene(elemento: Proceso): boolean {
    return this.items.includes(elemento)
  }

  recorrer(callback: (p: Proceso) => void) {
    this.items.forEach(callback)
  }
}

type TablaInstruccion = (string | number | number[] | null)[]
type TablaSalida = { nombre: string; arr: (number | string)[] }
type Estadistica = (string | number)[]

export const setterEstadoRR = (
  tablaInstrucciones: TablaInstruccion[],
  quantum: number,
): [TablaSalida[], Estadistica[]] => {
  if (quantum > 0) {
    return AlgoritmosPlanificacion(tablaInstrucciones, quantum)
  }
  return [[], []]
}

function AlgoritmosPlanificacion(
  tablaInstrucciones: TablaInstruccion[],
  quantum: number,
): [TablaSalida[], Estadistica[]] {
  const listaProcesos: Proceso[] = []
  const tablaSalida: TablaSalida[] = []
  const estadistica: Estadistica[] = []
  const PL: TablaSalida = { nombre: "PL", arr: [] }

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
    arrayBloqueos.sort((a, b) => a[0] - b[0])
    listaProcesos.push(new Proceso(p[0] as string, p[1] as number, p[2] as number, numeroDeBloqueos, arrayBloqueos))
    tablaSalida.push({ nombre: p[0] as string, arr: [] })
  })

  listaProcesos.sort((a, b) => a.llegada - b.llegada)

  const colaProcesos = new Cola()

  const getProcesoSiguiente = (): Proceso | null => {
    const colaProcesosEnEspera = new Cola()

    if (!colaProcesos.estaVacia()) {
      colaProcesos.desencolar()
    }

    listaProcesos.forEach((p) => {
      if (p.estado === "En espera") {
        colaProcesosEnEspera.encolar(p)
      }
    })

    colaProcesosEnEspera.recorrer((p) => {
      if (!colaProcesos.contiene(p)) {
        colaProcesos.encolar(p)
      }
    })

    colaProcesos.recorrer((p) => {
      if (p.estado !== "En espera") {
        colaProcesos.desencolar()
      }
    })

    return colaProcesos.items[0] || null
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
      const instanteFin = p.arr.length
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

      const retorno = instanteFin - inicio
      const tiempoPerdido = retorno - ejecucion
      const penalidad = Number.parseFloat((retorno / ejecucion).toFixed(2))

      // [nombre, retorno, tiempoPerdido, enEspera, penalidad, tiempoRespuesta, ejecucion, bloqueo, instanteFin]
      estadistica.push([
        p.nombre,
        retorno,
        tiempoPerdido,
        enEspera,
        penalidad,
        tiempoRespuesta,
        ejecucion,
        bloqueo,
        instanteFin,
      ])
    })
    return estadistica
  }

  let procesoActual: Proceso | null = listaProcesos[0]
  procesoActual.estado = "Ejecucion"
  let cicloReloj = 0
  let conteoQuantum = quantum

  while (listaProcesos.filter((p) => p.estado !== "Terminado").length > 0) {
    // Process arrivals
    listaProcesos.forEach((p) => {
      if (p.llegada === cicloReloj && p.estado === "Nuevo") {
        p.estado = "En espera"
        colaProcesos.encolar(p)
      }
    })

    // Set current process to execution
    if (procesoActual) {
      procesoActual.estado = "Ejecucion"
    }

    // Dispatcher cycle
    if (conteoQuantum === quantum) {
      PL.arr.push("Q")
      if (procesoActual && procesoActual.estado === "Ejecucion") {
        procesoActual.estado = "En espera"
      }

      // Unblock processes
      const procesosBloqueados = listaProcesos.filter((p) => p.estado === "Bloqueado")
      procesosBloqueados.forEach((pb) => {
        pb.tiempoBloqueo = pb.tiempoBloqueo - 1
        if (pb.tiempoBloqueo === 0) {
          pb.estado = "En espera"
          colaProcesos.encolar(pb)
        }
      })

      agregarColumnaTabla()
      procesoActual = getProcesoSiguiente()
      conteoQuantum = -1
    } else {
      // Regular execution cycle
      if (cicloReloj === PL.arr.length) {
        PL.arr.push(0)
      }

      if (PL.arr[cicloReloj] !== 0) {
        if (procesoActual) {
          procesoActual.estado = "En espera"
          procesoActual.ejecutado -= 1
        }
      }

      agregarColumnaTabla()

      // Unblock processes
      const procesosBloqueados = listaProcesos.filter((p) => p.estado === "Bloqueado")
      procesosBloqueados.forEach((pb) => {
        pb.tiempoBloqueo = pb.tiempoBloqueo - 1
        if (pb.tiempoBloqueo === 0) {
          pb.estado = "En espera"
          colaProcesos.encolar(pb)
        }
      })

      // Execute current process
      if (procesoActual) {
        procesoActual.ejecutado++

        // Check for blocking
        if (procesoActual.cantidadBloqueos > 0) {
          if (procesoActual.ejecutado === procesoActual.bloqueos[0][0]) {
            procesoActual.estado = "Bloqueado"
            procesoActual.tiempoBloqueo = procesoActual.bloqueos[0][1]
            procesoActual.cantidadBloqueos--
            procesoActual.bloqueos.shift()
            PL.arr.push("Q")
            conteoQuantum = -2
            procesoActual = getProcesoSiguiente()
            if (procesoActual) {
              procesoActual.estado = "Ejecucion"
            }
          }
        }
      }

      // Check for completion
      if (procesoActual && procesoActual.ejecutado === procesoActual.ejecucion) {
        procesoActual.estado = "Terminado"
        PL.arr.push("Q")
        if (procesoActual && procesoActual.estado === "Ejecucion") {
          procesoActual.estado = "En espera"
        }
        procesoActual = getProcesoSiguiente()
        conteoQuantum = -2
      }

      // Get next process if none is running
      if (!procesoActual) {
        procesoActual = getProcesoSiguiente()
        if (procesoActual) {
          procesoActual.estado = "Ejecucion"
        }
      }
    }

    cicloReloj++
    conteoQuantum++
  }

  tablaEstadisticas()
  tablaSalida.push(PL)
  return [tablaSalida, estadistica]
}
