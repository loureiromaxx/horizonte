import Chart from 'chart.js/auto';
import { calcularPlanoCompleto } from './calculos.js';
import { carregarPlano } from './plano-storage.js';

let grafico;

function renderizarGrafico() {
  const canvas = document.querySelector('canvas');
  if (!canvas) return;

  const projecao = calcularPlanoCompleto(carregarPlano());
  const patrimonio = projecao.patrimonio5Anos;
  const patrimonioMeta = projecao.patrimonioMeta;
  const limiteAnos = (projecao.anosAteMeta ?? 30) + 15;
  const metaAtingida = patrimonioMeta === null
    ? null
    : patrimonio.find((valor) => valor >= patrimonioMeta);
  const metaFixa = patrimonioMeta === null
    ? []
    : patrimonio
      .map((valor, ano) => ({ x: ano, y: patrimonioMeta }))
      .filter((ponto) => ponto.x <= limiteAnos);

  grafico?.destroy();
  grafico = new Chart(canvas, {
    type: 'line',
    data: {
        datasets: [{
            data: patrimonio.map((valor, ano) => ({ x: ano, y: valor })),
            fill: true,
            borderWidth: 2,
            borderColor: '#1D5B78',
            tension: 0.4,
            pointBackgroundColor: '#F0A33B',
            pointBorderColor: '#ffffff',
            pointRadius: context => {
                const ponto = context.dataset.data[context.dataIndex];
                return ponto && ponto.y === metaAtingida ? 6 : 0;
            },
            pointHoverRadius: context => {
                const ponto = context.dataset.data[context.dataIndex];
                return ponto && ponto.y === metaAtingida ? 8 : 0;
            }
        },
        {
            label: 'Meta Fixa',
            data: metaFixa, 
            borderColor: '#F0A33B',
            borderDash: [3, 4],
            fill: false,
            pointRadius: 0
        }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            x: {
                grid: {
                    display: false
                },
                type: 'linear',
                min: 0,
                max: Math.floor(limiteAnos / 5) * 5,
                ticks: {
                    stepSize: 5,
                    callback: v => v === 0 ? 'Hoje' : `${v} anos`,
                    font: {
                        family: "'DM Sans', 'sans-serif'",
                        size: 13,
                    },
                    color: '#333'
                }
            },
            y: {
                beginAtZero: true,
                ticks: {
                    callback: value => {
                        return value.toLocaleString('pt-BR', {
                            style: 'currency',
                            currency: 'BRL',
                            maximumFractionDigits: 0
                        });
                    },
                    font: {
                        family: "'DM Sans', 'sans-serif'",
                        size: 13,
                    },
                    color: '#333'
                }
            }
        },
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                callbacks: {
                    label: context => {
                        const valor = context.raw.y;
                        return `Patrimônio: ${valor.toLocaleString('pt-BR', {
                            style: 'currency',
                            currency: 'BRL'
                        })}`;
                    }
                }
            }
        }
    }
  });
}

renderizarGrafico();

window.addEventListener('pageshow', (evento) => {
  if (evento.persisted) renderizarGrafico();
});

window.addEventListener('storage', (evento) => {
  if (evento.key === null || evento.key === 'horizonte:plano') renderizarGrafico();
});