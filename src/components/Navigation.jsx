import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import ProgressBar from './pages/ProgressBar';

function Navigation() {
 const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const intervalRef = useRef(null);

  // Duración total: 5000ms, actualizamos cada 50ms => 100 pasos
  const DURATION = 5000;
  const INTERVAL = 50;
  const STEP = 100 / (DURATION / INTERVAL); // 1% por paso

  useEffect(() => {
    if (isLoading && progress < 100) {
      intervalRef.current = setInterval(() => {
        setProgress((prev) => {
          const next = prev + STEP;
          if (next >= 100) {
            clearInterval(intervalRef.current);
            return 100;
          }
          return next;
        });
      }, INTERVAL);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isLoading]);

  // Cuando llega al 100%, navega a /home
  useEffect(() => {
    if (progress >= 100) {
      const timer = setTimeout(() => {
        navigate('/ask');
      }, 400); // pequeña pausa para que vea el 100%
      return () => clearTimeout(timer);
    }
  }, [progress, navigate]);

  const handleStart = () => {
    if (!isLoading) {
      setProgress(0);
      setIsLoading(true);
    }
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.title}> ❤️ Cargando propuesta romántica</h1>
      <ProgressBar progress={progress} />

      <button
        onClick={handleStart}
        disabled={isLoading}
        style={{
          ...styles.button,
          ...(isLoading ? styles.buttonDisabled : {}),
        }}
      >
        {isLoading ? 'Cargando...' : 'Iniciar progreso'}
      </button>
      <p style={styles.disclaimerText}>
          <em>Disclaimer: </em>Este sitio web será eliminado en <strong>tres días</strong>. Si no se
          obtiene respuesta, se tomará como un <strong>no</strong> y no se
          volverá a abordar el tema.
        </p>
    </div>
  );
};

const styles = {
  page: {
    minHeight: '100dvh', // 👈 mejor que 100vh en móviles modernos
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'clamp(16px, 4vh, 30px)', // 👈 gap adaptable
    background: 'linear-gradient(135deg, #ebecf0 0%, #b4549c 100%)',
    fontFamily: 'system-ui, sans-serif',
    padding: 'clamp(16px, 4vw, 24px)', // 👈 padding adaptable
    boxSizing: 'border-box',
    width: '100%',
  },
  title: {
    color: '#f8f7f7',
    fontSize: 'clamp(1.5rem, 6vw, 2rem)', // 👈 se achica en móvil
    textShadow: '2px 2px 4px rgba(0,0,0,0.2)',
    textAlign: 'center',
    margin: 0,
    lineHeight: 1.2,
  },
  button: {
    marginTop: '20px',
    padding: 'clamp(12px, 3vw, 16px) clamp(24px, 8vw, 36px)', // 👈 se achica en móvil
    fontSize: 'clamp(1rem, 4vw, 1.1rem)',
    fontWeight: 'bold',
    color: '#f5f3f3',
    background: 'linear-gradient(90deg, #7e4069 0%, #b46eb8 100%)',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
    transition: 'transform 0.2s, opacity 0.2s',
    maxWidth: '320px', // 👈 evita que el botón sea gigante
    width: '100%',      // 👈 ocupa el ancho disponible pero con tope
  },
  buttonDisabled: {
    opacity: 0.6,
    cursor: 'not-allowed',
  },
  disclaimerText: {
    margin: 0,
    fontSize: 'clamp(0.85rem, 3.5vw, 0.95rem)', // 👈 legible sin ser enorme
    lineHeight: 1.5,
    color: '#444',
    maxWidth: '420px',
    textAlign: 'center',
  },
};

export default Navigation