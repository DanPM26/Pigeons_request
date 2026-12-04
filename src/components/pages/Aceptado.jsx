import React, { useState } from 'react';
import { useNavigate, useLocation  } from 'react-router-dom';
import PigeonReady from '../../assets/pigeon_ready.jpg';

function Aceptado() {
   const navigate = useNavigate();
  const { state } = useLocation();
  // Estado para los inputs
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [error, setError] = useState('');
  const { history = [] } = state || {};

  const handleConfirm = (e) => {
    e.preventDefault();

    // Validación simple
    if (!date || !time) {
      setError('Por favor, elige una fecha y una hora 🥺');
      return;
    }

    // Validar que la fecha no sea en el pasado
    const selected = new Date(`${date}T${time}`);
    if (selected < new Date()) {
      setError('¡Esa fecha ya pasó! Elige otra por favor 😅');
      return;
    }

    setError('');

    // Aquí puedes guardar los datos o navegar
    // Por ejemplo, pasarlos por state:
     navigate('/actividades', { state: { date, time, history} });
  };

  // Fecha mínima = hoy (para el input date)
  const today = new Date().toISOString().split('T')[0];

  return (
    <div style={styles.page}>
      <div style={styles.imageFrame}>
        <img src={PigeonReady} alt="Pichón feliz" style={styles.image} />
      </div>

      <h1 style={styles.title}>¡Genial! 🎉</h1>
      <p style={styles.subtitle}>¿Cuándo te gustaría que nos veamos?</p>

      <form onSubmit={handleConfirm} style={styles.form}>
        <div style={styles.field}>
          <label style={styles.label} htmlFor="date">
            📅 Fecha
          </label>
          <input
            id="date"
            type="date"
            value={date}
            min={today}
            onChange={(e) => setDate(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label} htmlFor="time">
            ⏰ Hora
          </label>
          <input
            id="time"
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            style={styles.input}
          />
        </div>

        {error && <p style={styles.error}>{error}</p>}

        <div style={styles.actions}>
          <button type="submit" style={styles.buttonConfirm}>
            Confirmar 💌
          </button>
        </div>
      </form>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100dvh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    fontFamily: 'system-ui, sans-serif',
    padding: 'clamp(16px, 5vw, 24px)',
    textAlign: 'center',
    gap: 'clamp(14px, 3vh, 22px)',
    boxSizing: 'border-box',
  },
  imageFrame: {
    width: 'clamp(120px, 35vw, 180px)',
    height: 'clamp(120px, 35vw, 180px)',
    borderRadius: '50%',
    backgroundColor: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)',
    border: '4px solid #fff',
    overflow: 'hidden',
    flexShrink: 0,
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '50%',
  },
  title: {
    fontSize: 'clamp(1.5rem, 6vw, 2.2rem)',
    color: '#333',
    margin: 0,
    lineHeight: 1.2,
  },
  subtitle: {
    fontSize: 'clamp(0.95rem, 3.5vw, 1.1rem)',
    color: '#555',
    margin: 0,
    maxWidth: '420px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: 'clamp(14px, 3vw, 18px)',
    width: '100%',
    maxWidth: '360px',
    background: 'rgba(255, 255, 255, 0.7)',
    padding: 'clamp(20px, 5vw, 28px)',
    borderRadius: '20px',
    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
    backdropFilter: 'blur(6px)',
    boxSizing: 'border-box',
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    textAlign: 'left',
    gap: '6px',
  },
  label: {
    fontWeight: 'bold',
    color: '#444',
    fontSize: 'clamp(0.88rem, 3vw, 0.95rem)',
  },
  input: {
    padding: 'clamp(10px, 3vw, 12px) clamp(12px, 3vw, 14px)',
    fontSize: 'clamp(0.95rem, 3.5vw, 1rem)',
    border: '2px solid #e0e0e0',
    borderRadius: '12px',
    outline: 'none',
    fontFamily: 'inherit',
    color: '#333',
    backgroundColor: '#fff',
    transition: 'border-color 0.2s ease',
    width: '100%',
    boxSizing: 'border-box',
    // evita zoom automático en iOS al enfocar (>=16px evita zoom; si es menor, se puede forzar con font-size)
  },
  error: {
    color: '#b65233',
    fontSize: 'clamp(0.82rem, 3vw, 0.9rem)',
    margin: 0,
    fontWeight: '600',
  },
  actions: {
    display: 'flex',
    gap: '12px',
    marginTop: '8px',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  buttonConfirm: {
    padding: 'clamp(11px, 3vw, 12px) clamp(20px, 5vw, 28px)',
    fontSize: 'clamp(0.92rem, 3.5vw, 1rem)',
    fontWeight: 'bold',
    color: '#fff',
    background: '#64c26c',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
    transition: 'transform 0.15s ease',
    flex: '1 1 160px',
    maxWidth: '100%',
  },
  buttonBack: {
    padding: 'clamp(11px, 3vw, 12px) clamp(20px, 5vw, 28px)',
    fontSize: 'clamp(0.92rem, 3.5vw, 1rem)',
    fontWeight: 'bold',
    color: '#fff',
    background: '#764ba2',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
    transition: 'transform 0.15s ease',
    flex: '1 1 120px',
    maxWidth: '100%',
  },
};

export default Aceptado