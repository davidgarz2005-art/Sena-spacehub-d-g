import './TicketsPage.css';

interface Ticket {
  id: string;
  titulo: string;
  descripcion: string;
  prioridad: 'Alta' | 'Media' | 'Baja';
}

const TICKETS: Ticket[] = [
  {
    id: 'TCK-001',
    titulo: 'PC-303-03 no enciende',
    descripcion: 'El equipo del Ambiente 303 no responde al encender, posible falla de fuente.',
    prioridad: 'Alta',
  },
  {
    id: 'TCK-002',
    titulo: 'Lentitud en Ambiente 302',
    descripcion: 'Varios equipos presentan lentitud al abrir aplicaciones de desarrollo.',
    prioridad: 'Media',
  },
];

function badgeClase(prioridad: Ticket['prioridad']) {
  if (prioridad === 'Alta') return 'badge badge--rojo';
  if (prioridad === 'Media') return 'badge badge--amarillo';
  return 'badge badge--verde';
}

function TicketsPage() {
  return (
    <div className="tickets-page">
      <div className="tickets-page__header">
        <div>
          <h2>Mesa de Ayuda y Ticketera de Fallas</h2>
          <p>Reporta y da seguimiento a incidencias de hardware y software</p>
        </div>
        <button className="btn-reportar">🛠️ Reportar Incidencia</button>
      </div>

      <div className="tickets-page__lista">
        {TICKETS.map((t) => (
          <div className="ticket-card" key={t.id}>
            <div className="ticket-card__top">
              <span className="ticket-card__id">{t.id}</span>
              <span className={badgeClase(t.prioridad)}>Prioridad {t.prioridad}</span>
            </div>
            <h3 className="ticket-card__titulo">{t.titulo}</h3>
            <p className="ticket-card__desc">{t.descripcion}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TicketsPage;
