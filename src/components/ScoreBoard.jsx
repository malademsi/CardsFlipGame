export default function ScoreBoard({score,tentatives,onClick}){
    return (
        <div className="scoreBoard">
            <p><span>Score : </span><span>{score}</span></p>
            <p><span>Tentatives : </span>{tentatives}<span></span></p>
            <button onClick={onClick}>Reset</button>
        </div>
    )

}