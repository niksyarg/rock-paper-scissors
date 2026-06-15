function BattleArea({ userChoice, houseChoice, gameState, result, onReset }) {
  return (
    <div className="battle-container">
      <div className="picked-side">
        <p>YOU PICKED</p>
        <div 
          className={`icon-btn large ${userChoice?.name} ${result === 'YOU WIN' ? 'winner-effect' : ''}`}
          style={{ '--accent-color': userChoice?.color }}
        >
          <div className="icon-inner">{userChoice?.icon}</div>
        </div>
      </div>

      {gameState === 'result' && (
        <div className="result-box">
          <h2>{result}</h2>
          <button className="play-again-btn" onClick={onReset}>PLAY AGAIN</button>
        </div>
      )}

      <div className="picked-side">
        <p>THE HOUSE PICKED</p>
        {houseChoice ? (
          <div 
            className={`icon-btn large ${houseChoice.name} ${result === 'YOU LOSE' ? 'winner-effect' : ''}`}
            style={{ '--accent-color': houseChoice.color }}
          >
            <div className="icon-inner">{houseChoice.icon}</div>
          </div>
        ) : (
          <div className="placeholder-circle"></div>
        )}
      </div>
    </div>
  );
}

export default BattleArea;