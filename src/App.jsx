import  { useState } from 'react';
import Header from './components/Header';
import GameChoice from './components/GameChoice';
import BattleArea from './components/BattleArea';
import RulesModal from './components/RulesModal';
import './App.css';

const choices = [
  { name: 'scissors', beats: ['paper', 'lizard'], color: '#eca10c', icon: '✌️' },
  { name: 'paper', beats: ['rock', 'spock'], color: '#4865f4', icon: '✋' },
  { name: 'rock', beats: ['scissors', 'lizard'], color: '#dc2e4e', icon: '✊' },
  { name: 'lizard', beats: ['spock', 'paper'], color: '#8c5de5', icon: '🦎' },
  { name: 'spock', beats: ['scissors', 'rock'], color: '#11a8bc', icon: '🖖' }
];

function App() {
  const [score, setScore] = useState(0);
  const [userChoice, setUserChoice] = useState(null);
  const [houseChoice, setHouseChoice] = useState(null);
  const [gameState, setGameState] = useState('selection'); // 'selection', 'countdown', 'result'
  const [result, setResult] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleUserPick = (choice) => {
    setUserChoice(choice);
    setGameState('countdown');

    setTimeout(() => {
      const randomChoice = choices[Math.floor(Math.random() * choices.length)];
      setHouseChoice(randomChoice);
      determineWinner(choice, randomChoice);
    }, 1000);
  };

  const determineWinner = (user, house) => {
    if (user.name === house.name) {
      setResult('DRAW');
    } else if (user.beats.includes(house.name)) {
      setResult('YOU WIN');
      setScore((prev) => prev + 1);
    } else {
      setResult('YOU LOSE');
      setScore((prev) => (prev > 0 ? prev - 1 : 0));
    }
    setGameState('result');
  };

  const resetGame = () => {
    setUserChoice(null);
    setHouseChoice(null);
    setResult('');
    setGameState('selection');
  };

  return (
    <div className="game-container">
      <Header score={score} />

      <main className="game-area">
        {gameState === 'selection' ? (
          <GameChoice choices={choices} onUserPick={handleUserPick} />
        ) : (
          <BattleArea 
            userChoice={userChoice} 
            houseChoice={houseChoice} 
            gameState={gameState} 
            result={result} 
            onReset={resetGame} 
          />
        )}
      </main>

      <button className="rules-btn" onClick={() => setIsModalOpen(true)}>RULES</button>

      <RulesModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}

export default App;