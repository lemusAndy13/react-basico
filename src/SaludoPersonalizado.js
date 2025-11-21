import { useState } from 'react';
import './SaludoPersonalizado.css';

function SaludoPersonalizado() {
  const [nombre, setNombre] = useState('');

  return (
    <div className="saludo-card">
      <input
        className="saludo-input"
        type="text"
        placeholder="Escribe tu nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      <div className="saludo-row">
        <h2>Hola {nombre || 'visitante'} 👋</h2>
        <button className="clear-btn" onClick={() => setNombre('')}>Limpiar</button>
      </div>
    </div>
  );
}

export default SaludoPersonalizado;


