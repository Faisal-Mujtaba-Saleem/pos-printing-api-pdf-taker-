import React from 'react'
import Card from './Card'
import "./menu.css"

const Menu = () => {
  const cards = Array.from({ length: 20 })

  return (
    <div className="menu-section">
      <div className="nav-title">Menu</div>
      <div className="menu-flex">
        {cards.map((_, index) => (
          <Card
            key={index}
            title="AMERICANO HOT"
            price="0.500"
            image="/americano.jpeg"
          />
        ))}
      </div>
    </div>
  )
}

export default Menu
