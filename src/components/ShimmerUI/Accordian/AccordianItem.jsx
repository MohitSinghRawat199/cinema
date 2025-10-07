import React from 'react'

const AccordianItem = ({Item,answer,activeIndex,setActiveIndex}) => {
  return (
    <div 
    onClick={setActiveIndex}
    className='border-2 border-gray-300 p-5 my-3 rounded-lg'>
        <div className='border-b-2 border-gray-100 flex justify-between pb-2 mb-2'>
            <h1 className='font-bold text-lg'>{Item}</h1>
            <span className='float-right'>{activeIndex ?  "▲":"▼"}</span>
        </div>
        {activeIndex && <p>{answer}</p>}
    </div>
  )
}

export default AccordianItem
