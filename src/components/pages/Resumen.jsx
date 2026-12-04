import React from 'react';
import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import PigeonHappy from '../../assets/pigeon_happy.jpg';

function Resumen() {

 const navigate = useNavigate();
  const { state } = useLocation();
  const { date, time, activities = [], history = [] } = state || {};
  const hasSentEmail = useRef(false);

  console.log('State en Resumen:', state);
  
  const ACTIVITIES_MAP = {
    pizza:     { label: 'Comida Italiana',      emoji: '🍕' },
    mexa:      { label: 'Comida Mexicana',      emoji: '🌮' },
    japonesa:  { label: 'Comida Japonesa',      emoji: '🍣' },
    china:     { label: 'Comida China',         emoji: '🥡' },
    cine:      { label: 'Cine',                 emoji: '🎬' },
    museo:     { label: 'Museo',                emoji: '🏛️' },
    picnic:    { label: 'Picnic',               emoji: '🍎' },
    caminata:  { label: 'Caminata',             emoji: '🚶' },
    cafeteria: { label: 'Visitar una cafetería', emoji: '☕' },
  };

  // 📜 Convierte el historial a texto legible para el correo
  const formatTrace = (hist) =>
    hist
      .map((h, i) => {
        const emoji = h.answer === 'yes' ? '💖' : '💔';
        const label = h.answer === 'yes' ? 'SÍ' : 'NO';
        return `Paso ${i + 1} — "${h.question}" → ${emoji} ${label} ("${h.label}")`;
      })
      .join('\n');

  useEffect(() => {
    if (hasSentEmail.current || !date || !time) return;
    hasSentEmail.current = true;

    const activityNames = activities
      .map((id) => ACTIVITIES_MAP[id]?.label)
      .filter(Boolean)
      .join(', ');

    const templateParams = {
      fecha: date,
      hora: time,
      actividades: activityNames || 'Ninguna seleccionada',
      trazo: formatTrace(history) || 'Sin trazo registrado',
      totalIntentos: history.length,
      respuestaFinal: 'SÍ, aceptó la cita 💖',
    };

    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        console.log('Correo enviado correctamente');
      })
      .catch((error) => {
        console.error('Error al enviar el correo:', error);
      });
  }, [date, time, activities, history]);

  const prettyDate = date
    ? new Date(`${date}T${time}`).toLocaleString('es-MX', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : '';
    
  return (
    <div style={styles.page}>
      <div style={styles.imageFrame}>
        <img src={PigeonHappy} alt="Pichón feliz" style={styles.image} />
      </div>

      <h1 style={styles.title}>¡Todo listo! 💕</h1>
      <p style={styles.subtitle}>Este es nuestro plan:</p>

      <div style={styles.card}>
        <p style={styles.dateText}>📅 {prettyDate}</p>

        <h2 style={styles.sectionTitle}>Actividades</h2>
        <ul style={styles.list}>
          {activities.map((id) => {
            const a = ACTIVITIES_MAP[id];
            if (!a) return null;
            return (
              <li key={id} style={styles.listItem}>
                <span style={{ fontSize: '1.4rem' }}>{a.emoji}</span>
                <span>{a.label}</span>
              </li>
            );
          })}
        </ul>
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
    padding: '20px',
    textAlign: 'center',
    gap: '16px',
  },
  imageFrame: {
    width: '150px',
    height: '150px',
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
  title: { fontSize: '2.2rem', color: '#333', margin: 0 },
  subtitle: { fontSize: '1.1rem', color: '#555', margin: 0 },
  card: {
    background: 'rgba(255,255,255,0.8)',
    padding: '24px 30px',
    borderRadius: '20px',
    boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
    maxWidth: '440px',
    width: '100%',
  },
  dateText: {
    fontSize: '1.1rem',
    fontWeight: 'bold',
    color: '#764ba2',
    margin: '0 0 16px',
    textTransform: 'capitalize',
  },
  sectionTitle: {
    fontSize: '1.1rem',
    color: '#333',
    margin: '0 0 10px',
    textAlign: 'left',
  },
  list: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  listItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    background: '#fff',
    padding: '10px 14px',
    borderRadius: '12px',
    boxShadow: '0 2px 6px rgba(0,0,0,0.06)',
    fontWeight: '600',
    color: '#444',
  },
  button: {
    padding: '12px 30px',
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

export default Resumen;