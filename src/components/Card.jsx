
export default function Card({animal,onClick}){
    return (
       
        <div className="card" onClick={() => onClick(animal)}>
            <div className={`card-inner ${animal.estTourne || animal.correspond ? "flipped" : ""}`}>
                <div className={"card-front"}>? </div>
                <div className="card-back">{animal.emoji}</div>
            </div>

            </div>
            
    
    )
}
