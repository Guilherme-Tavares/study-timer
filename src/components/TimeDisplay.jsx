function TimeDisplay({ remainingSeconds, isActive }) {
  // Converter segundos para formato MM:SS
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
  
  // Formatar com zero à esquerda
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  
  // Determinar se falta menos de 1 minuto (alerta visual)
  const isWarning = remainingSeconds < 60 && remainingSeconds > 0;
  const isComplete = remainingSeconds === 0;
  
  // Classes CSS dinâmicas para alertas visuais
  let displayClass = 'time-display';
  if (isComplete) {
    displayClass += ' time-complete';
  } else if (isWarning) {
    displayClass += ' time-warning';
  }
  
  return (
    <div className="time-display-container">
      <div className={displayClass}>
        {formattedTime}
      </div>
      {isComplete && (
        <p className="completion-message">Time's up! Great work! 🎉</p>
      )}
    </div>
  );
}

export default TimeDisplay;
