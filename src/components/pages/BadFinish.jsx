import React from 'react'
import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import PigeonSad from '../../assets/sad_pigeon.jpg';
import emailjs from '@emailjs/browser';

function BadFinish() {
   const navigate = useNavigate();
    const hasSentEmail = useRef(false); // evita duplicados en StrictMode

  useEffect(() => {
  if (hasSentEmail.current) return;
  hasSentEmail.current = true;
  const enviarCorreo = async () => {
    try {
      const now = new Date();

      const templateParams = {
        respuesta: 'La persona dijo que NO quiere salir 💔',
        fecha: now.toLocaleDateString('es-MX', { /* ... */ }),
        hora: now.toLocaleTimeString('es-MX', { /* ... */ }),
        intentos: '4 veces rechazó la invitación',
      };

      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID2,
        templateParams,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      console.log('📧 Correo de rechazo enviado');
      hasSentEmail.current = true;
    } catch (error) {
      console.error('❌ Error al enviar el correo:', error);
      // Opcional: marca como enviado para no reintentar en bucle
      hasSentEmail.current = true;
    }
  };

  enviarCorreo();
}, []);

  return (
    <div style={styles.page}>
      <div style={styles.imageFrame}>
        <img
          src={PigeonSad}
          alt="Pichón triste"
          style={{ ...styles.image, filter: 'grayscale(80%)' }}
        />
      </div>

      <h1 style={styles.title}>Está bien… 😔</h1>
      <p style={styles.subtitle}>
        Gracias por responder 🧡
      </p>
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
    background: 'linear-gradient(135deg, #d3d3d3 0%, #a8b0b8 100%)',
    fontFamily: 'system-ui, sans-serif',
    padding: '20px',
    textAlign: 'center',
    gap: '20px',
  },
  imageFrame: {
    width: '180px',
    height: '180px',
    borderRadius: '50%',
    backgroundColor: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '50%',
  },
  title: {
    fontSize: '2.2rem',
    color: '#333',
    margin: 0,
  },
  subtitle: {
    fontSize: '1.1rem',
    color: '#555',
    maxWidth: '400px',
    margin: 0,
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

export default BadFinish