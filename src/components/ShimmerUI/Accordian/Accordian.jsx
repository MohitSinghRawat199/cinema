import React, { useState } from 'react'
import Data from '../../Utils/constants'
import AccordianItem from './AccordianItem';

const Accordian = () => {
  console.log(Data.AccordianData);
  const [activeIndex, setActiveIndex] = useState("");
  return (
    <div className=' mx-auto w-[90%] md:w-[60%] my-10 cursor-pointer'>
      {
        Data.AccordianData.map((item)=>{
          return <AccordianItem 
          key={item.id} 
          Item={item.question} 
          activeIndex={activeIndex === item.id ? true : false}
          setActiveIndex={()=>setActiveIndex(prev=> prev === item.id ? "" : item.id)}  
          answer={item.answer}/>
        }) 
      }
    </div>
  )
}

export default Accordian
