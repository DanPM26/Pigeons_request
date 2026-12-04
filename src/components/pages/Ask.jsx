import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Pigeon from '../../assets/pigeon_smoking.jpeg'; // ajusta la ruta

function Ask() {
  const navigate = useNavigate();

  // 0 = pregunta inicial, 1 = "¿Segura?", 2 = "¿Segurísima?", 3 = "¿Segurisisísima?"
  const [step, setStep] = useState(0);

  // Mensajes según el paso
  const questionText = [
    '¿Te gustaría salir conmigo?',
    '¿Segura? 🥺',
    '¿Segurísima? 😢',
    '¿Segurisisísima? 😭',
  ][step];

  const handleNo = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Cuarto "No" → nueva página
      navigate('/rechazo');
    }
  };

  const handleYes = () => {
    navigate('/aceptado');
  };

  return (
    <div style={styles.page}>
      <div style={styles.imageFrame}>
        <img src={Pigeon} alt="Pichón" style={styles.image} />
      </div>

      <h1 style={styles.title}>{questionText}</h1>

      <div style={styles.yesno}>
        <button style={styles.buttonYes} onClick={handleYes}>
          Sí 💖
        </button>
        <button style={styles.buttonNo} onClick={handleNo}>
          No 😢
        </button>
      </div>

      {/* Indicador de progreso de las preguntas (opcional) */}
      <div style={styles.dots}>
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            style={{
              ...styles.dot,
              ...(i <= step ? styles.dotActive : {}),
            }}
          />
        ))}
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
    border: '4px solid #fff',
    overflow: 'hidden',
    marginBottom: '10px',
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
    minHeight: '3rem',
    transition: 'opacity 0.3s ease',
  },
  yesno: {
    display: 'flex',
    gap: '20px',
    justifyContent: 'center',
    flexWrap: 'wrap',
    margin: '10px 0',
  },
  buttonYes: {
    padding: '12px 36px',
    fontSize: '1.1rem',
    fontWeight: 'bold',
    color: '#fff',
    background: '#64c26c',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
    transition: 'transform 0.15s ease',
  },
  buttonNo: {
    padding: '12px 36px',
    fontSize: '1.1rem',
    fontWeight: 'bold',
    color: '#fff',
    background: '#b65233',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
    transition: 'transform 0.15s ease',
  },
  dots: {
    display: 'flex',
    gap: '8px',
    marginTop: '10px',
  },
  dot: {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    backgroundColor: 'rgba(0,0,0,0.15)',
    transition: 'background-color 0.3s ease',
  },
  dotActive: {
    backgroundColor: '#b65233',
  },
};

export default Ask;