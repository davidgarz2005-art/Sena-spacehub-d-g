import './BarChartLab.css';

type ColorLab = 'green' | 'cyan' | 'yellow';

interface Laboratorio {
  nombre: string;
  porcentaje: number;
  color: ColorLab;
}

interface BarChartLabProps {
  laboratorios: Laboratorio[];
}

function BarChartLab({ laboratorios }: BarChartLabProps) {
  return (
    <div className="barchart-lab">
      {laboratorios.map((lab) => (
        <div className="barchart-lab__fila" key={lab.nombre}>
          <div className="barchart-lab__etiqueta">
            <span>{lab.nombre}</span>
            <span className={`barchart-lab__porcentaje barchart-lab__porcentaje--${lab.color}`}>
              {lab.porcentaje}%
            </span>
          </div>
          <div className="barchart-lab__track">
            <div
              className={`barchart-lab__fill barchart-lab__fill--${lab.color}`}
              style={{ width: `${lab.porcentaje}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default BarChartLab;
