import React, { useRef, useState } from 'react'

const Toast = () => {
    const [Toast, setToast] = useState([]);
    const timeref = useRef([]);
    const addItem = (type, message) =>{
        const id = Math.floor(new Date().getTime() + Math.random());
        const newToast = {id, type, message};
        setToast([...Toast, newToast]);
        timeref.current[id]=setTimeout(()=>{DeleteItem(id)},8000);
    }
   
    const DeleteItem = (index) =>{  
     setToast(prev=>{
      return prev.filter((item,i)=>item.id!==index);
     });
    }

    console.log(Toast.message);
  return (
    <div className='relative'> 
      <div className='absolute top-0 right-0 m-2'>
       {
        Toast.map((item,index)=>{
          return(
            <div className={`border-2 w-[200px] p-2 m-2 flex justify-between 
            ${item.type == "Success"? "bg-green-700":"bg-gray-300" && 
              item.type == "Warning"? "bg-red-500":"bg-gray-300"
            && item.type == "Info"? "bg-blue-500":"bg-gray-300"
            && item.type == "Error"? "bg-yellow-500":"bg-gray-300"
            && item.type == "Default"? "bg-gray-500":"bg-gray-300"
              }`}
            key={item.id}>
              <span>{item.message}</span>
              <span onClick={()=>DeleteItem(item.id)}>X</span>
            </div>
          )
        })
        }
      </div>
    <div className='flex justify-center items-center h-screen'>
    <div>
      <button 
      className='border-2 p-2 bg-amber-100 m-2'
      onClick={()=>{addItem("Success","Success")}}
      >
        Success</button>
      <button onClick={()=>{addItem("Info","Info")}} className='border-2 p-2 bg-amber-100 m-2'>Info</button>
      <button 
      onClick={()=>{addItem("Warning","Warning")}}
      className='border-2 p-2 bg-amber-100 m-2'>Warning</button>        
      <button 
      onClick={()=>{addItem("Error","Error")}}
      className='border-2 p-2 bg-amber-100 m-2'>Error</button>
      <button 
      onClick={()=>{addItem("Default","Default")}}
      className='border-2 p-2 bg-amber-100 m-2'>Default</button>
    </div>
    </div>
    
    </div>
  )
}

export default Toast
