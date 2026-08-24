import StatCard from '../../components/StatCard/StatCard';
import BarChartLab from '../../components/BarChartLab/BarChartLab';
import DonutChart from '../../components/DonutChart/DonutChart';
import WeeklyChart from '../../components/WeeklyChart/WeeklyChart';
import './DashboardPage.css';

const LABORATORIOS: { nombre: string; porcentaje: number; color: 'green' | 'cyan' | 'yellow' }[] = [
  { nombre: 'Ambiente 301 - Desarrollo Web (ADSO)', porcentaje: 50, color: 'green' },
  { nombre: 'Ambiente 302 - Redes y Bases de Datos', porcentaje: 75, color: 'cyan' },
  { nombre: 'Ambiente 303 - Mantenimiento Hardware', porcentaje: 60, color: 'yellow' },
];

const ESTADO_EQUIPOS: { etiqueta: string; valor: number; color: 'green' | 'yellow' | 'cyan' | 'red' }[] = [
  { etiqueta: 'Operativo', valor: 10, color: 'green' },
  { etiqueta: 'Mantenimiento', valor: 2, color: 'yellow' },
];

const PRESTAMOS_SEMANA: { dia: string; valor: number }[] = [
  { dia: 'Lun', valor: 3 },
  { dia: 'Mar', valor: 5 },
  { dia: 'Mié', valor: 2 },
  { dia: 'Jue', valor: 6 },
  { dia: 'Vie', valor: 4 },
  { dia: 'Sáb', valor: 1 },
  { dia: 'Dom', valor: 0 },
];

function DashboardPage() {
  return (
    <div className="dashboard-page">
      <div className="dashboard-page__encabezado">
        <div>
          <h2>Panel Principal de Ambientes y Tecnología</h2>
          <p>Indicadores en tiempo real de laboratorios de cómputo</p>
        </div>
        <span className="estado-sistema">
          <span className="estado-sistema__punto" /> Estado del Sistema: Óptimo
        </span>
      </div>

      <div className="dashboard-page__stats">
        <StatCard
          titulo="Total Equipos Cómputo"
          valor="5"
          nota="10 Operativos / 2 Mantenimiento"
          color="green"
        />
        <StatCard
          titulo="Préstamos Activos"
          valor="0"
          nota="En uso por aprendices ADSO"
          color="cyan"
        />
        <StatCard
          titulo="Ocupación Ambientes"
          valor="85%"
          nota="Laboratorios 301 y 302 activos"
          color="green"
        />
        <StatCard
          titulo="Incidencias de Hardware"
          valor="0"
          nota="1 Prioridad Alta / 1 Media"
          color="red"
        />
      </div>

      <div className="dashboard-page__paneles">
        <section className="panel">
          <div className="panel__header">
            <h3>📊 Tasa de Ocupación por Laboratorio</h3>
            <span className="panel__tag">En tiempo real</span>
          </div>
          <BarChartLab laboratorios={LABORATORIOS} />
        </section>

        <section className="panel">
          <div className="panel__header">
            <h3>🟢 Distribución de Estado e Historial</h3>
            <span className="panel__tag">Semana actual</span>
          </div>
          <DonutChart total={12} segmentos={ESTADO_EQUIPOS} />
          <WeeklyChart datos={PRESTAMOS_SEMANA} />
        </section>
      </div>
    </div>
  );
}

export default DashboardPage;
