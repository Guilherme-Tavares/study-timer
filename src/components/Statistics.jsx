function Statistics({ completedSessions, totalStudyTime }) {
  // Formatar o tempo total estudado
  const formatTotalTime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  return (
    <div className="statistics-container">
      <h2 className="statistics-title">Statistics</h2>
      <div className="statistics-grid">
        <div className="stat-card">
          <div className="stat-value">{completedSessions}</div>
          <div className="stat-label">Completed Sessions</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{formatTotalTime(totalStudyTime)}</div>
          <div className="stat-label">Total Study Time</div>
        </div>
      </div>
    </div>
  );
}

export default Statistics;
