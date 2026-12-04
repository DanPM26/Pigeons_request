import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom';

function DatePage() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { history = [] } = state || {}; // ✅ recibe history

  const handleConfirm = (e) => {
    e.preventDefault();
    // ... validaciones ...
    navigate('/actividades', {
      state: { date, time, history }, // ✅ reenvía history
    });
  };
  // ...
}

export default DataPage