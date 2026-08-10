import '../ModalNovedad/ModalNovedad.css'

export interface ModalNovedadProps {
  titulo: string;
  mensaje: string;
  onClose: () => void; // Callback obligatoria enviada por el Padre
}

export default function ModalNovedad({ titulo, mensaje, onClose }: ModalNovedadProps) {
  return (
    <div className="modal-overlay">
      <div className="modal-container">
                <h3 className='modal-title'>{titulo}</h3>

                <p className='modal-body'>{mensaje}</p>
            
            <button onClick={onClose} className='btn-modal-action'>Cerrar Modal</button>
      </div>
    </div>
  );
}