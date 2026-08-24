import './StatCard.css';

interface StatCardProps {
  titulo: string;
  valor: string;
  nota: string;
  color?: string;
}

function StatCard({ titulo, valor, nota, color = 'green' }: StatCardProps) {
  return (
    <div className={`stat-card stat-card--${color}`}>
      <p className="stat-card__titulo">{titulo}</p>
      <p className="stat-card__valor">{valor}</p>
      <p className="stat-card__nota">{nota}</p>
    </div>
  );
}

export default StatCard;
