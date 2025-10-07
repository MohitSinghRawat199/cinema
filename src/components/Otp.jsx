import React, { useRef, useState } from 'react'

const Otp = () => {
  const[Length,setLength]=useState(new Array(5).fill(""));
  const ref = useRef([]);

  const handleKeyDowun=(e,index)=>{ 
    let key = e.key
    if(key==="Backspace" && index>=0)
    {    
    let newArr=[...Length];
    newArr[index]="";
    setLength(newArr);
    ref.current[index-1].focus();
    return;
    }
    if(isNaN(e.key))
    {
        return;
    }
    let newArr=[...Length];
    newArr[index]=key;
    setLength(newArr);
    if(index<Length.length-1)
    {
        ref.current[index+1].focus();
    }
    
  }
  
  return (
    <div className='flex gap-1 justify-center items-center h-screen'>
      {
        Length.map((val,index)=>{
            return(
                
                <input
                className='m-2 p-2 border-2 border-black w-10 text-center'
                key={index}
                ref={((input)=>{ref.current[index]=input})}
                onKeyDown={(e)=>{
                    handleKeyDowun(e,index)
                }}
                type="text"
                value={val}
                />
            )
        })
    }
    </div>
  )
}

export default Otp
