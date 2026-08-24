import './WeeklyChart.css';

interface DiaPrestamo {
  dia: string;
  valor: number;
}

interface WeeklyChartProps {
  datos: DiaPrestamo[];
}

function WeeklyChart({ datos }: WeeklyChartProps) {
  const max = Math.max(...datos.map((d) => d.valor), 1);

  return (
    <div className="weekly-chart">
      <p className="weekly-chart__titulo">Préstamos Semanales</p>
      <div className="weekly-chart__barras">
        {datos.map((d) => (
          <div className="weekly-chart__col" key={d.dia}>
            <div
              className="weekly-chart__barra"
              style={{ height: `${(d.valor / max) * 100}%` }}
              title={`${d.valor} préstamos`}
            />
            <span className="weekly-chart__dia">{d.dia}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WeeklyChart;
