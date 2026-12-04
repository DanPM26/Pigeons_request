import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Pigeon from '../../assets/pigeon_smoking.jpeg'; // ajusta la ruta

const STEPS = [
  {
    question: '¿Te gustaría salir conmigo?',
    yesLabel: 'Sí 💖',
    noLabel: 'No 😢',
  },
  {
    question: '¿Segura? 🥺',
    yesLabel: 'Hmmm... No, mejor sí salimos 💖',
    noLabel: 'Sí. Estoy segura que no 😢',
  },
  {
    question: '¿Segurísima? 😢',
    yesLabel: 'No, ya lo pensé bien, ¡salgamos! 💖',
    noLabel: 'Si, estoy segurisima 😢',
  },
  {
    question: '¿Segurisisísima? 😭',
    yesLabel: '¡O que la...ta bien, pues! Salgamos 💖',
    noLabel: 'Estoy segurisisísima que no. Sorry 😭',
  },
];

function Ask() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [history, setHistory] = useState([]); // 👈 trazo de respuestas

  const current = STEPS[step];
  const isLastStep = step === STEPS.length - 1;

  // Registra una decisión en el historial
const recordAnswer = (answer) => {
  const entry = {
    step,
    question: current.question,
    answer,
    label: answer === 'yes' ? current.yesLabel : current.noLabel,
    timestamp: new Date().toISOString(),
  };
  const updatedHistory = [...history, entry];
  console.log("updateHistory", updatedHistory);
  setHistory(updatedHistory);
  return updatedHistory;
};

  const handleYes = () => {
  const entry = {
    step,
    question: current.question,
    answer: 'yes',
    label: current.yesLabel,
    timestamp: new Date().toISOString(),
  };
  const updatedHistory = [...history, entry];
  console.log("Updatedhistory en Ask del sí:", updatedHistory);
  navigate('/aceptado', {
    state: { history: updatedHistory }, // ✅ pasa history
  });
};

  const handleNo = () => {
    const updatedHistory = recordAnswer('no');

    if (isLastStep) {
      console.log("isLastStep", isLastStep);
      navigate('/rechazo', {
        state: {
          history: updatedHistory,
          intentos: step + 1,
          rejectedAt: new Date().toISOString(),
        },
      });
    } else {
      setStep(step + 1);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.imageFrame}>
        <img src={Pigeon} alt="Pichón" style={styles.image} />
      </div>

      <h1 key={step} style={styles.title}>{current.question}</h1>

      <div style={styles.yesno}>
        <button style={styles.buttonYes} onClick={handleYes}>
          {current.yesLabel}
        </button>
        <button style={styles.buttonNo} onClick={handleNo}>
          {current.noLabel}
        </button>
      </div>

      {/* Indicador de progreso */}
      <div style={styles.dots}>
        {STEPS.map((_, i) => (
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