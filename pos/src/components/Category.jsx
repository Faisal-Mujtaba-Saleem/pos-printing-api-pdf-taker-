import React from 'react'
import './category.css' // make sure to create this CSS file

const Category = () => {
  const categories = [
    "Speciality Coffee",
    "Drinks",
    "Bakery and Sweets",
    "Extra",
    "BBQ"
  ]

  return (
    <div className="category-section">
      <div className="nav-title">Category</div>
      <div className="nav-content category-list">
        {categories.map((item, index) => (
          <button key={index} className="category-button">
            {item}
          </button>
        ))}
      </div>
    </div>
  )
}

export default Category
