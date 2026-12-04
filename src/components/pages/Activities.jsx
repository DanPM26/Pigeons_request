import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import PigeonGo from '../../assets/pigeon_think.jpg';

// Catálogo de actividades (sin duración)
const ACTIVITIES = [
  { id: 'pizza',     label: 'Comida Italiana',      emoji: '🍕' },
  { id: 'mexa',      label: 'Comida Mexicana',      emoji: '🌮' },
  { id: 'japonesa',  label: 'Comida Japonesa',      emoji: '🍣' },
  { id: 'china',     label: 'Comida China',         emoji: '🥡' },
  { id: 'cine',      label: 'Cine',                 emoji: '🎬' },
  { id: 'museo',     label: 'Museo',                emoji: '🏛️' },
  { id: 'picnic',    label: 'Picnic',               emoji: '🍎' },
  { id: 'caminata',  label: 'Caminata',             emoji: '🚶' },
  { id: 'cafeteria', label: 'Visitar una cafetería', emoji: '☕' },
];

function Activities() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { date, time, history = [] } = state || {}; 

  const [selected, setSelected] = useState([]);

  const toggle = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

 const handleConfirm = () => {
    if (selected.length === 0) return;
    navigate('/resumen', {
      state: { date, time, activities: selected, history }, // ✅ reenvía history
    });
  };

  return (
    <div style={styles.page}>
      <div style={styles.imageFrame}>
        <img src={PigeonGo} alt="Pichón" style={styles.image} />
      </div>

      <h1 style={styles.title}>¿Qué te gustaría hacer? 🎉</h1>
      <p style={styles.subtitle}>Puedes escoger más de una opción</p>

      <div style={styles.grid}>
        {ACTIVITIES.map((a) => {
          const isActive = selected.includes(a.id);
          return (
            <button
              key={a.id}
              type="button"
              onClick={() => toggle(a.id)}
              style={{
                ...styles.card,
                ...(isActive ? styles.cardActive : {}),
              }}
            >
              <span style={styles.cardEmoji}>{a.emoji}</span>
              <span style={styles.cardLabel}>{a.label}</span>
              <span
                style={{
                  ...styles.check,
                  ...(isActive ? styles.checkActive : {}),
                }}
              >
                {isActive ? '✓' : ''}
              </span>
            </button>
          );
        })}
      </div>

      <div style={styles.actions}>
        <button
          type="button"
          onClick={handleConfirm}
          disabled={selected.length === 0}
          style={{
            ...styles.buttonConfirm,
            ...(selected.length === 0 ? styles.buttonDisabled : {}),
          }}
        >
          Confirmar 💌
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    fontFamily: 'system-ui, sans-serif',
    padding: '30px 20px',
    textAlign: 'center',
    gap: '20px',
  },
  imageFrame: {
    width: '140px',
    height: '140px',
    borderRadius: '50%',
    backgroundColor: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)',
    border: '4px solid #fff',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '50%',
  },
  title: { fontSize: '2rem', color: '#333', margin: 0 },
  subtitle: { fontSize: '1rem', color: '#555', margin: 0 },

  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
    gap: '14px',
    width: '100%',
    maxWidth: '760px',
    marginTop: '10px',
  },
  card: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '6px',
    padding: '18px 12px',
    background: 'rgba(255,255,255,0.85)',
    border: '2px solid transparent',
    borderRadius: '16px',
    cursor: 'pointer',
    fontFamily: 'inherit',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
    transition: 'transform 0.15s ease, border-color 0.2s, background 0.2s',
  },
  cardActive: {
    borderColor: '#64c26c',
    background: '#eafbe9',
    transform: 'scale(1.03)',
  },
  cardEmoji: { fontSize: '2rem' },
  cardLabel: {
    fontSize: '0.95rem',
    fontWeight: 'bold',
    color: '#333',
  },
  check: {
    position: 'absolute',
    top: '8px',
    right: '8px',
    width: '22px',
    height: '22px',
    borderRadius: '50%',
    border: '2px solid #ccc',
    background: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.85rem',
    color: '#fff',
    fontWeight: 'bold',
  },
  checkActive: {
    background: '#64c26c',
    borderColor: '#64c26c',
  },
  actions: {
    display: 'flex',
    gap: '14px',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  buttonConfirm: {
    padding: '12px 32px',
    fontSize: '1rem',
    fontWeight: 'bold',
    color: '#fff',
    background: '#64c26c',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
    transition: 'transform 0.15s ease',
  },
  buttonDisabled: {
    opacity: 0.5,
    cursor: 'not-allowed',
  },
  buttonBack: {
    padding: '12px 28px',
    fontSize: '1rem',
    fontWeight: 'bold',
    color: '#fff',
    background: '#764ba2',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
  },
};

export default Activities;