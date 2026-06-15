function GameChoise({ choices, onUserPick}){
  return (
    <div className="pentagon-layout">
      {choices.map((choice) => (
        <button
        key={choice.name}
        className={`icon-btn ${choice.name}`}
        style={{ '--accent-color' : choice.color}}
        onClick={() => onUserPick(choice)}
        >
          <div className="icon-inner">{choice.icon}</div>
        </button>
      ))}
    </div>
  );
}

export default GameChoise;