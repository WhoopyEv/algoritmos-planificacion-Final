export const options = {
  indexAxis: "y" as const,
  maintainAspectRatio: false,
  elements: {
    bar: {
      borderWidth: 2,
    },
  },
  responsive: true,
  animation: {
    duration: 1000,
    easing: "easeInOutQuart" as const,
  },
  transitions: {
    show: {
      animations: {
        x: {
          from: 0,
        },
        y: {
          from: 0,
        },
      },
    },
  },
  plugins: {
    title: {
      display: false,
      text: "Resultado",
    },
    legend: {
      display: false,
    },
  },
  scales: {
    x: {
      stacked: true,
      min: 0,
      max: 80,
      ticks: {
        precision: 1,
        stepSize: 1,
      },
    },
    y: {
      stacked: true,
    },
  },
}
