function TimerControls({ isActive, onStart, onPause, onReset, hasTimeRemaining }) {
  return (
    <div className="timer-controls">
      {!isActive ? (
        <button 
          className="control-button start-button"
          onClick={onStart}
          disabled={!hasTimeRemaining}
        >
          Start
        </button>
      ) : (
        <button 
          className="control-button pause-button"
          onClick={onPause}
        >
          Pause
        </button>
      )}
      
      <button 
        className="control-button reset-button"
        onClick={onReset}
      >
        Reset
      </button>
    </div>
  );
}

export default TimerControls;
