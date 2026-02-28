import './style.css'
import ScoreBoard from "./components/ScoreBoard"
import Board from './components/Board'
import { useState, useEffect } from 'react'
export default function App() {
  const animaux = [
    { id: 1, emoji: "🐶", estTourne: false, correspond: false },
    { id: 2, emoji: "🐶", estTourne: false, correspond: false },
    { id: 3, emoji: "🐻", estTourne: false, correspond: false },
    { id: 4, emoji: "🐻", estTourne: false, correspond: false },
    { id: 5, emoji: "🦊", estTourne: false, correspond: false },
    { id: 6, emoji: "🦊", estTourne: false, correspond: false },
    { id: 7, emoji: "🐼", estTourne: false, correspond: false },
    { id: 8, emoji: "🐼", estTourne: false, correspond: false },
    { id: 9, emoji: "🐨", estTourne: false, correspond: false },
    { id: 10, emoji: "🐨", estTourne: false, correspond: false },
    { id: 11, emoji: "🐯", estTourne: false, correspond: false },
    { id: 12, emoji: "🐯", estTourne: false, correspond: false }
  ]

  const [cartes, setCartes] = useState(melangerCartes(animaux))
  const [cartesTourne, setCartesTourne] = useState([])
  const [score, setScore] = useState(0)
  const [tentatives, setTentatives] = useState(0)


  function melangerCartes(tableau) {
    let copie = [...tableau]
    let i = copie.length - 1
    while (i > 0) {
      let j = Math.random()
      j = Math.floor(j * (i + 1))
      let tampon = copie[i]
      copie[i] = copie[j]
      copie[j] = tampon
      i = i - 1
    }
    return copie
  }

  function handleCardClick(card) {
    if (card.estTourne) return;
    if (card.correspond) return;
    if (cartesTourne.length >= 2) {
      return;
    }
    else {
      const nouvelle = cartes.map((carte) => {
        if (card.id === carte.id) { return { ...carte, estTourne: true } }
        else { return carte }

      })
      setCartes(nouvelle)
      setCartesTourne([...cartesTourne, card])



    }
  }

  useEffect(() => {
    if (cartesTourne.length !== 2) return
    else {

      setTentatives(tentatives + 1)

      let carte1 = cartesTourne[0]
      let carte2 = cartesTourne[1]
      if (carte1.emoji === carte2.emoji) {
        setScore(score + 1)
        const nouvellesListes = cartes.map((carte) => {
          if (carte.id === carte1.id || carte.id === carte2.id) {
            return { ...carte, correspond: true }
          } else return carte
        })
        setCartes(nouvellesListes)
        setCartesTourne([])
      }
      else {
        setTimeout(() => {
          const nouvellesListes = cartes.map((carte) => {
            if (carte.correspond !== true) return ({ ...carte, estTourne: false })
            else {
              return carte
            }
          }

          )
          setCartes(nouvellesListes)
          setCartesTourne([])


        }, 1000)
      }


    }


  }, [cartesTourne])

  function handleReset() {
    setCartes(melangerCartes(animaux))
    setScore(0)
    setTentatives(0)
    setCartesTourne([])


  }
  const  [conditionSuccess,setConditionSuccess] = useState( 0)
  useEffect(() => {
  if (score === cartes.length / 2 && score !== 0) {
    setConditionSuccess("successWindow")
  }
}, [score])
  // 
  return (
    <>
      <ScoreBoard score={score} tentatives={tentatives} onClick={handleReset} />
      <Board liste={cartes} onCardClick={handleCardClick} />
      <div id={conditionSuccess} >
        <button id="closeSuccess" onClick={()=>{setConditionSuccess("deactivate")}}>x</button>
        <div>
          <p id='#msgSuccess'>{score === (cartes.length / 2) && "Vous avez reussi!"}</p>
          <p>{conditionSuccess==="successWindow" && <> <span>Score : {score}</span><span>Tentatives : {tentatives}</span></>}</p>
          {conditionSuccess==="successWindow" &&  <button onClick={()=>{handleReset()
            setConditionSuccess("deactivate")
          }}>Nouvelle Partie</button>}
        
        </div>
      </div>


    </>
  )
}
//Tout code jsx doit etre dans une seule balise.
