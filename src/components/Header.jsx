function Header({score}){
return(
    <header className="score-header">
        <div className="title">
            <h1>ROCK</h1>
            <h1>PAPER</h1>
            <h1>SCISSORS</h1>
            <h1>LIZARD</h1>
            <h1>SPOCK</h1>
        </div>
        <div className="score-box">
            <span className="score-title">SCORE</span>
            <span className="score-number">{score}</span>
        </div>
    </header>
);
}

export default Header;