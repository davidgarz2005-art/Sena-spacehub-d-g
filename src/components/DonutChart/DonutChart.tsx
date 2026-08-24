import './DonutChart.css';

type ColorSegmento = 'green' | 'yellow' | 'cyan' | 'red';

const COLORS: Record<ColorSegmento, string> = {
  green: '#22c55e',
  yellow: '#eab308',
  cyan: '#38bdf8',
  red: '#ef4444',
};

interface Segmento {
  etiqueta: string;
  valor: number;
  color: ColorSegmento;
}

interface DonutChartProps {
  total: number;
  segmentos: Segmento[];
}

function DonutChart({ total, segmentos }: DonutChartProps) {
  let acumulado = 0;
  const stops = segmentos.map((seg) => {
    const inicio = (acumulado / total) * 360;
    acumulado += seg.valor;
    const fin = (acumulado / total) * 360;
    return `${COLORS[seg.color]} ${inicio}deg ${fin}deg`;
  });

  const gradient = `conic-gradient(${stops.join(', ')})`;

  return (
    <div className="donut-chart">
      <div className="donut-chart__circulo" style={{ background: gradient }}>
        <div className="donut-chart__centro">
          <span className="donut-chart__numero">{total}</span>
          <span className="donut-chart__label">equipos</span>
        </div>
      </div>

      <ul className="donut-chart__leyenda">
        {segmentos.map((seg) => (
          <li key={seg.etiqueta}>
            <span className={`donut-chart__punto donut-chart__punto--${seg.color}`} />
            {seg.etiqueta} ({seg.valor})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DonutChart;
