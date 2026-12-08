"use client";

import {
  Chart as ChartJS,
  Filler,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
  type ChartData,
  type ChartOptions,
  type TooltipItem,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { HORIZONTE_PROJECAO_ANOS } from "../lib/dashboard-calculos";

ChartJS.register(Filler, LineElement, LinearScale, PointElement, Tooltip);

interface DashboardChartProps {
  patrimonio: number[];
  meta: number | null;
  anosAteMeta: number | null;
}

export function DashboardChart({ patrimonio, meta, anosAteMeta }: DashboardChartProps) {
  const limiteAnos = Math.min(HORIZONTE_PROJECAO_ANOS, (anosAteMeta ?? 30) + 15);
  const metaAtingida = meta === null ? null : patrimonio.find((valor) => valor >= meta) ?? null;

  const data: ChartData<"line"> = {
    datasets: [
      {
        data: patrimonio.map((valor, ano) => ({ x: ano, y: valor })),
        fill: true,
        borderWidth: 2,
        borderColor: "#1D5B78",
        backgroundColor: "rgba(29, 91, 120, 0.1)",
        tension: 0.4,
        pointBackgroundColor: "#F0A33B",
        pointBorderColor: "#ffffff",
        pointRadius: (context) => {
          const ponto = context.dataset.data[context.dataIndex] as { y: number } | undefined;
          return ponto?.y === metaAtingida ? 6 : 0;
        },
        pointHoverRadius: (context) => {
          const ponto = context.dataset.data[context.dataIndex] as { y: number } | undefined;
          return ponto?.y === metaAtingida ? 8 : 0;
        },
      },
      {
        label: "Meta",
        data: meta === null
          ? []
          : patrimonio.map((_, x) => ({ x, y: meta })),
        borderColor: "#F0A33B",
        borderDash: [3, 4],
        fill: false,
        pointRadius: 0,
      },
    ],
  };

  const options: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        type: "linear",
        min: 0,
        max: Math.floor(limiteAnos / 5) * 5,
        grid: { display: false },
        ticks: {
          stepSize: 5,
          callback: (valor) => valor === 0 ? "Hoje" : `${valor} anos`,
          font: { family: "'DM Sans', sans-serif", size: 13 },
          color: "#333",
        },
      },
      y: {
        beginAtZero: true,
        ticks: {
          callback: (valor) => Number(valor).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
            maximumFractionDigits: 0,
          }),
          font: { family: "'DM Sans', sans-serif", size: 13 },
          color: "#333",
        },
      },
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (context: TooltipItem<"line">) => {
            const ponto = context.raw as { y: number };
            return `Patrimônio: ${ponto.y.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}`;
          },
        },
      },
    },
  };

  return <Line data={data} options={options} />;
}
