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
      <h1 style={styles.title}> ❤️ Se iniciará la carga de propuesta rómantica</h1>
      <h1 style={styles.subtitle}>¿Estás lista?</h1>
      <ProgressBar progress={progress} />
      <h5 style={styles.start}>Presiona el botón para comenzar</h5>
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
          <em>Disclaimer: </em>Este sitio web será eliminado el día<strong> lunes 7 de diciembre del 2026 a las 12:00hrs</strong>. Si no se
          obtiene respuesta, se tomará como un <strong>no</strong> y no se
          volverá a abordar el tema.
        </p>
    </div>
  );
};

const styles = {
  page: {
    minHeight: '100dvh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'clamp(16px, 3vh, 28px)',
    background: 'linear-gradient(135deg, #ebecf0 0%, #b4549c 100%)',
    fontFamily: 'system-ui, sans-serif',
    padding: 'clamp(20px, 5vw, 32px)',
    boxSizing: 'border-box',
    textAlign: 'center',
  },
  title: {
    color: '#f8f7f7',
    fontSize: 'clamp(1.3rem, 5vw, 1.9rem)',
    margin: 0,
    textShadow: '2px 2px 6px rgba(0,0,0,0.35)',
    lineHeight: 1.25,
    maxWidth: '640px',
  },
  subtitle: {
    color: '#f8f7f7',
    fontSize: 'clamp(1.5rem, 6vw, 2.2rem)',
    fontWeight: 'bold',
    margin: 0,
    textShadow: '2px 2px 6px rgba(0,0,0,0.35)',
    letterSpacing: '0.5px',
  },
  start: {
    color: '#f8f7f7',
    fontSize: 'clamp(0.85rem, 3.5vw, 1rem)',
    fontWeight: '500',
    margin: 0,
    opacity: 0.9,
    letterSpacing: '0.3px',
  },
  button: {
    marginTop: '8px',
    padding: 'clamp(12px, 3vw, 16px) clamp(28px, 8vw, 40px)',
    fontSize: 'clamp(1rem, 4vw, 1.1rem)',
    fontWeight: 'bold',
    color: '#f5f3f3',
    background: 'linear-gradient(90deg, #7e4069 0%, #b46eb8 100%)',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    boxShadow: '0 4px 15px rgba(0,0,0,0.25)',
    transition: 'transform 0.2s, opacity 0.2s, box-shadow 0.2s',
    width: '100%',
    maxWidth: '320px',
  },
  buttonDisabled: {
    opacity: 0.6,
    cursor: 'not-allowed',
  },
  disclaimerText: {
    marginTop: 'clamp(16px, 4vh, 28px)',
    maxWidth: '440px',
    padding: 'clamp(12px, 3vw, 16px) clamp(16px, 4vw, 22px)',
    background: 'rgba(255, 255, 255, 0.75)',
    borderLeft: '4px solid #7e4069',
    borderRadius: '10px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
    fontSize: 'clamp(0.82rem, 3.2vw, 0.95rem)',
    lineHeight: 1.5,
    color: '#444',
    textAlign: 'left',
  },
  debug: {
  marginTop: '12px',
  padding: '12px',
  background: 'rgba(0,0,0,0.75)',
  color: '#9effa0',
  fontSize: '0.7rem',
  fontFamily: 'monospace',
  borderRadius: '10px',
  maxWidth: '520px',
  width: '100%',
  maxHeight: '200px',
  overflow: 'auto',
  textAlign: 'left',
  whiteSpace: 'pre-wrap',
},
};

export default Navigation