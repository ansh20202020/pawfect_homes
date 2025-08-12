import React from 'react'
import './cards.css'
const Cards = (props) => {
    return (
        <>
            <div className='cards-container'>
                <div class="cards">
      <div class="image">
        <img src={props.url} class="img" />
      </div>
      <div class="content">
        <h1>{props.title}</h1>
        <p>{props.p}</p>
      </div>
    </div>
            </div>
        </>
    )
}

export default Cards
