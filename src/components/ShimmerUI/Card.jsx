import React from 'react'

const Card = ({url,title}) => {
  return (
    <div className='flex flex-col items-center justify-center gap-2 p-4'>
      <img src={url} className='h-[210px]' alt='url'/>
      <p>{title}</p>
    </div>
  )
}

export default Card
