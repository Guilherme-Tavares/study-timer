import { useState, useEffect } from 'react';
import TimeDisplay from './TimeDisplay';
import TimerControls from './TimerControls';
import TimeInput from './TimeInput';
import Statistics from './Statistics';

function StudyTimer() {
  // Estados necessários
  const [remainingSeconds, setRemainingSeconds] = useState(1500); // 25 minutos padrão
  const [isActive, setIsActive] = useState(false);
  const [completedSessions, setCompletedSessions] = useState(0);
  const [totalStudyTime, setTotalStudyTime] = useState(0);
  const [initialMinutes, setInitialMinutes] = useState(25);

  // useEffect para controlar o intervalo do temporizador
  useEffect(() => {
    let interval = null;

    if (isActive && remainingSeconds > 0) {
      interval = setInterval(() => {
        setRemainingSeconds(seconds => seconds - 1);
      }, 1000);
    } else if (remainingSeconds === 0 && isActive) {
      // Detectar quando o tempo chega a zero
      setIsActive(false);
      setCompletedSessions(prev => prev + 1);
      setTotalStudyTime(prev => prev + initialMinutes);
    }

    // Limpar o intervalo quando o componente desmontar ou quando as dependências mudarem
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, remainingSeconds, initialMinutes]);

  // Função para iniciar o temporizador
  const handleStart = () => {
    if (remainingSeconds > 0) {
      setIsActive(true);
    }
  };

  // Função para pausar o temporizador
  const handlePause = () => {
    setIsActive(false);
  };

  // Função para resetar o temporizador
  const handleReset = () => {
    setIsActive(false);
    setRemainingSeconds(initialMinutes * 60);
  };

  // Função para definir os minutos iniciais
  const handleSetMinutes = (minutes) => {
    if (!isActive) {
      setInitialMinutes(minutes);
      setRemainingSeconds(minutes * 60);
    }
  };

  return (
    <div className="study-timer-container">
      <div className="study-timer-card">
        <h1 className="study-timer-title">Study Timer</h1>
        
        <TimeInput 
          initialMinutes={initialMinutes}
          onSetMinutes={handleSetMinutes}
          isActive={isActive}
        />

        <TimeDisplay 
          remainingSeconds={remainingSeconds}
          isActive={isActive}
        />

        <TimerControls 
          isActive={isActive}
          onStart={handleStart}
          onPause={handlePause}
          onReset={handleReset}
          hasTimeRemaining={remainingSeconds > 0}
        />

        <Statistics 
          completedSessions={completedSessions}
          totalStudyTime={totalStudyTime}
        />
      </div>
    </div>
  );
}

export default StudyTimer;
