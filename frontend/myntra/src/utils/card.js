import React from 'react'
import '../styles/Card.scss'

const Card = ({ id, img, brand, name, price, onClick }) => {
  return (
    <div className='product-card' onClick={() => onClick(id)} style={{ cursor: 'pointer' }}>
      <div className='product-image'>
        <img src={img} alt={name} />
      </div>
      <div className='product-details'>
        <h3 className='brand'>{brand}</h3>
        <p className='name'>{name}</p>
        <p className='price'>{price}</p>
      </div>
    </div>
  )
}

export default Card