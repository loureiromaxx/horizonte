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

ChartJS.register(Filler, LineElement, LinearScale, PointElement, Tooltip);

interface SimuladorChartProps {
  patrimonioAtual: number[];
  patrimonio25Anos: number[];
  meta: number | null;
  anosAteMeta: number | null;
}

export function SimuladorChart({
  patrimonioAtual,
  patrimonio25Anos,
  meta,
  anosAteMeta,
}: SimuladorChartProps) {
  const limiteAnos = Math.min(45, Math.max(30, (anosAteMeta ?? 30) + 10));
  const maxEixoX = Math.floor(limiteAnos / 5) * 5;

  const pontoMetaAtual =
    meta === null ? null : patrimonioAtual.find((valor) => valor >= meta) ?? null;

  const data: ChartData<"line"> = {
    datasets: [
      {
        label: "Plano atual",
        data: patrimonioAtual.map((valor, ano) => ({ x: ano, y: valor })),
        fill: false,
        borderWidth: 3,
        borderColor: "#1D5B78",
        tension: 0.35,
        pointBackgroundColor: "#F0A33B",
        pointBorderColor: "#ffffff",
        pointBorderWidth: 2,
        pointRadius: (context) => {
          const ponto = context.dataset.data[context.dataIndex] as
            | { x: number; y: number }
            | undefined;
          return ponto?.y === pontoMetaAtual ? 7 : 0;
        },
        pointHoverRadius: 7,
      },
      {
        label: "Para chegar em 25 anos",
        data: patrimonio25Anos.map((valor, ano) => ({ x: ano, y: valor })),
        fill: false,
        borderWidth: 3,
        borderColor: "#2B8A68",
        borderDash: [7, 5],
        tension: 0.35,
        pointBackgroundColor: "#F0A33B",
        pointBorderColor: "#ffffff",
        pointBorderWidth: 2,
        pointRadius: (context) => {
          const ponto = context.dataset.data[context.dataIndex] as
            | { x: number; y: number }
            | undefined;
          return ponto?.x === 25 && meta !== null ? 7 : 0;
        },
        pointHoverRadius: 7,
      },
      {
        label: "Meta",
        data:
          meta === null
            ? []
            : Array.from({ length: maxEixoX + 1 }, (_, x) => ({ x, y: meta })),
        borderColor: "#F0A33B",
        borderWidth: 2,
        borderDash: [7, 5],
        fill: false,
        pointRadius: 0,
        pointHoverRadius: 0,
      },
    ],
  };

  const options: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: "index",
      intersect: false,
    },
    scales: {
      x: {
        type: "linear",
        min: 0,
        max: maxEixoX,
        grid: { display: false },
        ticks: {
          stepSize: 5,
          callback: (valor) => (valor === 0 ? "Hoje" : `${valor} anos`),
          font: { family: "'DM Sans', sans-serif", size: 12 },
          color: "#5B6E77",
        },
      },
      y: {
        beginAtZero: true,
        grid: { color: "#D6DFE3" },
        ticks: {
          callback: (valor) => {
            const num = Number(valor);
            if (num >= 1_000_000) {
              return `R$ ${(num / 1_000_000).toLocaleString("pt-BR", {
                maximumFractionDigits: 1,
              })} mi`;
            }
            if (num >= 1_000) {
              return `R$ ${(num / 1_000).toLocaleString("pt-BR", {
                maximumFractionDigits: 0,
              })} mil`;
            }
            return `R$ ${num}`;
          },
          font: { family: "'DM Sans', sans-serif", size: 12 },
          color: "#5B6E77",
        },
      },
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          title: (items) => {
            const ano = items[0]?.parsed.x ?? 0;
            return ano === 0 ? "Hoje" : `Em ${ano} anos`;
          },
          label: (context: TooltipItem<"line">) => {
            const ponto = context.raw as { y: number };
            const valorFormatado = ponto.y.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
              maximumFractionDigits: 0,
            });
            return `${context.dataset.label}: ${valorFormatado}`;
          },
        },
      },
    },
  };

  return <Line data={data} options={options} />;
}