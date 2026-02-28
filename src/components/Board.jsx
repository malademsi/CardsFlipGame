import { useState } from "react"
import Card from "./Card"
export default function Board({liste, onCardClick}) {
    

        
    
  
    return (
        <div className='board'>
            {liste.map((element)=>{
               return <Card key={element.id} animal={element} onClick={onCardClick}/>
            })}

           
        </div>
    )
}