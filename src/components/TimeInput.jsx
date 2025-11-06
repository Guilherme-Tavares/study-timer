import { useState } from 'react';

function TimeInput({ initialMinutes, onSetMinutes, isActive }) {
  const [inputValue, setInputValue] = useState(initialMinutes);

  // Atualizar o valor do input quando initialMinutes mudar
  const handleInputChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
  };

  // Aplicar o novo tempo quando o usuário pressionar Enter ou sair do input
  const handleSetTime = () => {
    const minutes = parseInt(inputValue);
    if (minutes > 0 && minutes <= 999) {
      onSetMinutes(minutes);
    } else {
      // Reverter para o valor anterior se inválido
      setInputValue(initialMinutes);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSetTime();
    }
  };

  return (
    <div className="time-input-container">
      <label htmlFor="minutes-input" className="time-input-label">
        Session Duration (minutes):
      </label>
      <div className="time-input-wrapper">
        <input
          id="minutes-input"
          type="number"
          min="1"
          max="999"
          value={inputValue}
          onChange={handleInputChange}
          onBlur={handleSetTime}
          onKeyPress={handleKeyPress}
          disabled={isActive}
          className="time-input"
        />
        <button
          onClick={handleSetTime}
          disabled={isActive}
          className="set-time-button"
        >
          Set
        </button>
      </div>
    </div>
  );
}

export default TimeInput;
