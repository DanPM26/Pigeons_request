import React from 'react'

function ProgressBar({ progress }) {
  return (
    <div style={styles.container}>
      <div style={styles.barWrapper}>
        <div
          style={{
            ...styles.barFill,
            width: `${progress}%`,
          }}
        />
      </div>
      <p style={styles.percentage}>{Math.round(progress)}%</p>
    </div>
  );
};

const styles = {
  container: {
    width: '100%',
    maxWidth: '500px',
    textAlign: 'center',
  },
  barWrapper: {
    width: '100%',
    height: '20px',
    backgroundColor: '#e0e0e0',
    borderRadius: '10px',
    overflow: 'hidden',
    boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)',
  },
  barFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #4facfe 0%, #00f2fe 100%)',
    borderRadius: '10px',
    transition: 'width 0.1s linear',
  },
  percentage: {
    marginTop: '10px',
    fontSize: '1.2rem',
    color: '#333',
    fontWeight: 'bold',
  },
};

export default ProgressBar