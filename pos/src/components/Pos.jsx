import React from "react"
import Bill from "./Bill"
import Menu from "./Menu"
import Category from "./Category"
import "./nav.css"

function Pos() {
  return (
<div className="Pos-container">
  <div className="left-side">
    <Bill />
    <Menu />
  </div>
  <div className="right-side">
    <Category />
  </div>
</div>


  )
}

export default Pos
