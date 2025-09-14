import React from 'react'

const Card = ({ imageUrl, title, description }) => {
  return (
    <div className='Cards'>
       <img
        src={imageUrl}
        alt={title}
      />
      <h2>{title}</h2>
      <p>
        {description}
      </p>
      <button>Buy now</button>
    </div>
  )
}

export default Card