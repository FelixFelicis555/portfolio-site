import React from "react";
import { JSX } from "react/jsx-runtime";

interface IProps {
    cardInfo:{
       dates: string 
       title:string 
       subtitle: string 
       description: string 

    }[]
}

const Card:React.FC<IProps>=({cardInfo})=>{

    const renderCardInfo=():JSX.Element[] =>{
        return cardInfo.map(card => {
        return (
            <li className="card">
                <div className="date">{card.dates}</div>
                <h4 className="card_title">{card.title}</h4>
                <div className="card_subtitle">{card.subtitle}</div>
                <div className="card_desc">{card.description}</div>
            </li>
        )
        })
 }
 return (
    <ul>{renderCardInfo()}</ul>
 )
}
export default Card;