import React from 'react'
import './card.css' // optional for styling

const Card = ({ title, price, image }) => {
  return (
    <div className="card">
      <img src="/americano.jpeg" alt={title} className="card-img" />
 <div className="card-body">
        <h3 className="card-title">{title}</h3>
        <p className="card-price">Price: OMR {price}</p>
      </div>
    </div>
  )
}

export default Card
