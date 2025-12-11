export type TablaInstruccion = (string | number | number[] | null)[]
export let datosTabla: TablaInstruccion[] = []
export let algoritmo = ""
export let maxValue = 0
export const cantidadBloqueos = { cant: 1 }

export function setDatos(datos: TablaInstruccion[]) {
  datosTabla = Array.from(datos)
  for (let index = 0; index < datosTabla.length; index++) {
    for (let j = 0; j < datosTabla[index].length; j++) {
      if (Array.isArray(datosTabla[index][j])) {
        const bloqueo = datosTabla[index][j] as number[]
        if (bloqueo[0] == null && bloqueo[1] == null) {
          datosTabla[index][j] = null
        }
      }
    }
  }
}

export function cargarDatos(datos: TablaInstruccion[]) {
  datosTabla = datos
}

function tieneElementosRepetidos(array: (string | number)[]) {
  return new Set(array).size !== array.length
}

export function isValidTable(datos: TablaInstruccion[]): [boolean, string] {
  const nombres: (string | number)[] = []
  for (let index = 0; index < datos.length; index++) {
    const nombre = datos[index][0]
    const llegada = datos[index][1]
    const duracion = datos[index][2]

    nombres.push(nombre as string | number)

    if (nombre === null || nombre === "" || (typeof nombre === "string" && nombre.trim() === "")) {
      return [false, `El proceso #${index + 1} debe tener un nombre.`]
    }
    if (llegada === null || llegada === "") {
      return [false, `El proceso ${nombre} debe tener un tiempo de llegada.`]
    }
    if (duracion === null || duracion === "") {
      return [false, `El proceso ${nombre} debe tener una duración.`]
    }

    if ((llegada as number) < 0) {
      return [false, `El proceso ${nombre} no puede tener un tiempo de llegada negativo.`]
    }
    if ((duracion as number) <= 0) {
      return [false, `El proceso ${nombre} debe tener una duración mayor a 0.`]
    }

    let ultimoInicioBloqueo = 0
    for (let j = 3; j < datos[index].length; j++) {
      const bloqueo = datos[index][j]

      if (!bloqueo || (Array.isArray(bloqueo) && bloqueo[0] === null && bloqueo[1] === null)) continue

      const [inicio, tiempo] = bloqueo as number[]

      if (inicio === null || inicio === "" || tiempo === null || tiempo === "") {
        if (inicio !== null || tiempo !== null) {
          return [false, `Bloqueo incompleto en el proceso ${nombre}.`]
        }
        continue
      }

      if (inicio < 0) {
        return [false, `El inicio del bloqueo en el proceso ${nombre} no puede ser negativo.`]
      }

      if (tiempo <= 0) {
        return [false, `La duración del bloqueo en el proceso ${nombre} debe ser mayor a 0.`]
      }

      if (inicio >= (duracion as number)) {
        return [
          false,
          `El bloqueo en ${inicio} inicia después o al finalizar el proceso ${nombre} (Duración: ${duracion}).`,
        ]
      }

      if (inicio <= ultimoInicioBloqueo && j > 3) {
        return [false, `Los bloqueos en el proceso ${nombre} deben estar ordenados y no solaparse.`]
      }

      ultimoInicioBloqueo = inicio
    }
  }

  if (tieneElementosRepetidos(nombres)) {
    return [false, "Existen procesos con el mismo nombre."]
  }
  return [true, "ok"]
}

export function setAlgoritmo(value: string) {
  algoritmo = value
}

type DatasetItem = {
  data: number[]
  backgroundColor: string
  borderColor: string
}

export function normalizar(datos: { nombre: string; arr: (number | string)[] }[]) {
  const resultado: number[][] = []
  const color: string[][] = []
  let nombres: string[] = []
  maxValue = 0
  for (let index = 0; index < datos.length; index++) {
    resultado.push([])
    color.push([])
    nombres.push(datos[index].nombre)
    const info = datos[index].arr
    let actual = info[0]
    let count = 0
    for (let j = 0; j < info.length; j++) {
      if (info[j] === actual) {
        count += 1
      } else {
        resultado[index].push(count)
        color[index].push(obtenerColor(actual))
        count = 1
        actual = info[j]
      }
    }
    resultado[index].push(count)
    color[index].push(obtenerColor(actual))
  }
  for (let index = 0; index < resultado.length; index++) {
    let tmp = 0
    for (let k = 0; k < resultado[index].length; k++) {
      tmp += resultado[index][k]
    }
    if (maxValue < tmp) {
      maxValue = tmp
    }
  }
  nombres = nombres.reverse()
  const datasets = convertirDataset(resultado, color)
  const finalResult = []
  for (let index = 0; index < datasets.length; index++) {
    const tmp = { labels: [nombres[index]], datasets: datasets[index] }
    finalResult.push(tmp)
  }

  return finalResult
}

function convertirDataset(datos: number[][], colores: string[][]): DatasetItem[][] {
  const dataset: DatasetItem[][] = []
  for (let index = 0; index < datos.length; index++) {
    dataset.push([])
    for (let j = 0; j < datos[index].length; j++) {
      dataset[index].push({
        data: [datos[index][j]],
        backgroundColor: colores[index][j],
        borderColor: colores[index][j],
      })
    }
  }
  return dataset.reverse()
}

function obtenerColor(tipo: number | string): string {
  if (tipo === 0) {
    return "rgba(255, 99, 132, 0)"
  } else if (tipo === "E") {
    return "rgba(99, 255, 124, 0.5)"
  } else if (tipo === "EE") {
    return "rgba(113, 116, 128, 0.5)"
  } else if (tipo === "B") {
    return "rgba(255, 99, 132, 0.5)"
  } else if (tipo === "Q") {
    return "rgba(99, 132, 255, 0.5)"
  }
  return "rgba(0, 0, 0, 0)"
}
