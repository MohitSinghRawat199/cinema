import React from 'react'

const PaginationCard = ({ title, price, thumbnail, description }) => {
    console.log(title);
    return (
        <div>           
            <div className='border-2 bg-gray-200 border-black w-62 p-2 m-2'>
            <img src={thumbnail} />
            <h1 className='font-bold text-black m-1'>{title}</h1>
            <p>{description}</p>
            <p className='font-medium'>{price}</p>
        </div>
        </div>

    )
}

export default PaginationCard
