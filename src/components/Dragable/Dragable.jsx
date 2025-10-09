import React, { useRef, useState } from 'react'

const Dragable = () => {
    const initialData = {
        Todo: [
            "Design UI mockups",
            "Set up project repository",
            "Write unit test",
            "Integrate payment gateway",
        ],
        "In Progress": ["Develop authentication flow", "Implement responsive design"],
        Completed: [
            "Set up CI/CD pipeline",
            "Conduct code reviews",
            "Deploy initial version to staging",
        ],
    };
    const [Data, setData] = useState(initialData);
    const ItemRef = useRef();
    const containerRef = useRef();


   const HandleOnDragStart=(e,item,container)=>{
    e.target.style.opacity=0.5;
    ItemRef.current = item;
    containerRef.current=container;
   }
   const HandleOnDragEnd=(e)=>{
    e.target.style.opacity=1;
   }

   const handleDrop =(e,targetContainer)=>{
    let source = containerRef.current;
    let item = ItemRef.current;
    setData((prev)=>{
        let newData = structuredClone(prev);;
        newData[source]=newData[source].filter((i)=>i!=item);
        newData[targetContainer]=[...newData[targetContainer],item];
        return newData;
    })
   }

   const DragOver = (e)=>{
    e.preventDefault();
   }

    return (
        <div className='flex justify-around'>
         {
            Object.keys(Data).map((container,index)=>{
                return(
                  <div key={index} 
                  onDrop={(e)=>{
                    handleDrop(e,container)
                  }}
                  onDragOver={DragOver}
                  className='bg-gray-400 h-[300px] p-3 m-2'>
                    <h2 className='font-bold'>{container}</h2>
                    <div>
                    {
                    Data[container].map((item,i)=>{
                        return(
                        <div 
                        draggable
                        onDragStart={(e)=>HandleOnDragStart(e,item,container)}
                        onDragEnd={(e)=>HandleOnDragEnd(e)}
                        className='bg-white m-2 p-2 cursor-pointer'>  
                            <h3>{item}</h3> 
                        </div>
                        )
                    })
                    }
                    </div>
                  </div>
                )
            })
         }
        </div>
    )
}

export default Dragable
