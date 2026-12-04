import React, { useState } from 'react';
import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import PigeonHappy from '../../assets/pigeon_happy.jpg';
import Imagen from '../../assets/pigens_love.jpg';


const GUEST_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID_INVITADO;

function Resumen() {

 const navigate = useNavigate();
  const { state } = useLocation();
  const { date, time, activities = [], history = [] } = state || {};
  const hasSentEmail = useRef(false);

  const hasSentOwnerEmail = useRef(false);
  const [guestEmail, setGuestEmail] = useState('');
  const [sendingGuestEmail, setSendingGuestEmail] = useState(false);
  const [guestEmailSent, setGuestEmailSent] = useState(false);
  const [guestEmailError, setGuestEmailError] = useState('');

  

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

  const activityNames = activities
    .map((id) => ACTIVITIES_MAP[id]?.label)
    .filter(Boolean)
    .join(', ');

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

  // Envía tu correo de notificación con el trazo completo
  useEffect(() => {
    if (hasSentOwnerEmail.current || !date || !time) return;
    hasSentOwnerEmail.current = true;

    const ownerTemplateParams = {
      fecha: date,
      hora: time,
      fecha_formateada: prettyDate,
      actividades: activityNames || 'Ninguna seleccionada',
      trazo: formatTrace(history) || 'Sin trazo registrado',
      totalIntentos: history.length,
      respuesta: 'SÍ, aceptó la cita 💖',
    };

    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        ownerTemplateParams,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        console.log('Correo principal enviado correctamente');
      })
      .catch((error) => {
        console.error('Error al enviar el correo principal:', error);
      });
  }, [date, time, activities, history, prettyDate, activityNames]);

  // Envía el correo con los datos de la cita al correo que escriba
  const handleSendGuestEmail = async (e) => {
    e.preventDefault();
    setGuestEmailError('');
    const trimmedEmail = guestEmail.trim();


   console.log('📧 guestEmail (estado):', guestEmail);
  console.log('📧 trimmedEmail:', trimmedEmail);
   console.log('📧 ¿incluye @?:', trimmedEmail.includes('@'));


    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setGuestEmailError('Escribe un correo electrónico válido.');
      return;
    }

    setSendingGuestEmail(true);

     // Convertir la imagen local a Base64
  const res = await fetch(Imagen);
  const blob = await res.blob();
  const base64Image = await new Promise((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.readAsDataURL(blob);
  });


    const guestTemplateParams = {
      correo_invitado: trimmedEmail,
      to_email: trimmedEmail,
      fecha: date,
      hora: time,
      fecha_formateada: prettyDate,
      actividades: activityNames || 'Ninguna seleccionada'
    };

    const attachments = [
    {
      name: 'pigens_love.jpg',
      data: base64Image,
      encoding: 'base64'
    }
  ];

      // console.log('📤 guestTemplateParams:', guestTemplateParams);

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        GUEST_TEMPLATE_ID,
        guestTemplateParams,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        {attachments}
      );
      setGuestEmailSent(true);
    } catch (error) {
      console.error('Error al enviar el correo de la cita:', error);
      setGuestEmailError('No se pudo enviar el correo. Inténtalo de nuevo.');
    } finally {
      setSendingGuestEmail(false);
    }
  };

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

           {/* Formulario de invitado */}
        <div style={styles.divider} />

        <div style={styles.guestBox}>
          <h2 style={styles.sectionTitle}>💌 Recibe los detalles</h2>
          <p style={styles.guestHint}>
            Déjame tu correo y te envío la fecha, hora y actividades.
          </p>

          {guestEmailSent ? (
            <div style={styles.successBox}>
              <span style={styles.successEmoji}>✅</span>
              <span>¡Correo enviado! Revisa tu bandeja de entrada.</span>
            </div>
          ) : (
            <form onSubmit={handleSendGuestEmail} style={styles.form}>
              <input
                id="guest-email"
                type="email"
                value={guestEmail}
                onChange={(e) => setGuestEmail(e.target.value)}
                placeholder="tu-correo@ejemplo.com"
                disabled={sendingGuestEmail}
                required
                style={styles.input}
              />
              <button
                type="submit"
                disabled={sendingGuestEmail}
                style={{
                  ...styles.buttonGuest,
                  ...(sendingGuestEmail ? styles.buttonDisabled : {}),
                }}
              >
                {sendingGuestEmail ? 'Enviando…' : 'Enviar detalles a mi correo'}
              </button>

              {guestEmailError && (
                <p style={styles.errorText}>{guestEmailError}</p>
              )}
            </form>
          )}
          </div>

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
   // Formulario invitado
   divider: {
    height: '1px',
    background: 'rgba(0,0,0,0.08)',
    margin: '24px 0',
  },
  guestBox: {
    textAlign: 'left',
  },
  guestHint: {
    fontSize: 'clamp(0.85rem, 3vw, 0.95rem)',
    color: '#666',
    margin: '0 0 14px',
    lineHeight: 1.4,
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  input: {
    padding: 'clamp(10px, 3vw, 12px) clamp(12px, 3vw, 14px)',
    fontSize: '16px', // evita zoom en iOS
    border: '2px solid #e0e0e0',
    borderRadius: '12px',
    outline: 'none',
    fontFamily: 'inherit',
    color: '#333',
    backgroundColor: '#fff',
    transition: 'border-color 0.2s ease',
    width: '100%',
    boxSizing: 'border-box',
  },
  buttonGuest: {
    padding: 'clamp(11px, 3vw, 13px) clamp(18px, 5vw, 24px)',
    fontSize: 'clamp(0.9rem, 3.5vw, 1rem)',
    fontWeight: 'bold',
    color: '#fff',
    background: 'linear-gradient(90deg, #7e4069 0%, #b46eb8 100%)',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    boxShadow: '0 4px 15px rgba(126, 64, 105, 0.3)',
    transition: 'transform 0.15s ease, opacity 0.2s',
    width: '100%',
  },
  buttonDisabled: {
    opacity: 0.6,
    cursor: 'not-allowed',
  },
  errorText: {
    color: '#c0392b',
    fontSize: 'clamp(0.8rem, 3vw, 0.88rem)',
    margin: 0,
    fontWeight: '600',
  },
  successBox: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '14px 16px',
    background: '#eafbe9',
    border: '2px solid #64c26c',
    borderRadius: '12px',
    color: '#2e7d32',
    fontWeight: '600',
    fontSize: 'clamp(0.85rem, 3vw, 0.95rem)',
    textAlign: 'left',
  },
  successEmoji: {
    fontSize: '1.4rem',
    flexShrink: 0,
  },

};

export default Resumen;