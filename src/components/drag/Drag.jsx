import React, { useRef, useState } from 'react'

const Drag = () => {

    const intialdata = {
        Todo: [
            "Design UI mockups",
            "Set up project repository",
            "Write unit tests",
        ],
        "In Progress": [
            "Develop authentication flow",
            "Implement responsive design",
        ],
        Completed: [
            "Set up CI/CD pipeline",
            "Deploy initial version to staging",
        ],
    }

    const [Data, setData] = useState(intialdata);
    const sourceRef = useRef();
    const itemRef = useRef();

    const handleDrag = (e, container, item) => {
        e.target.style.opacity = 0.5;
        sourceRef.current = container;
        itemRef.current = item;
    }

    const handleDragEnd = (e) => {
        e.target.style.opacity = 1;
    }

    const handleDrop = (e, target) => {
        e.preventDefault();
        let source = sourceRef.current;
        let item = itemRef.current;
        setData((prev) => {
            let newData = { ...prev };
            newData[source] = newData[source].filter((i) => i !== item);
            newData[target] = [...newData[target], item];
            return newData;
        })
    }

    const handleOver = (e) => {
        e.preventDefault();
    }

    return (
        <div >
            <div className='flex justify-around h-[400px]'>
                {
                    Object.keys(Data).map((container, i) => {
                        return (
                               
                                <div
                                 key={i}
                                className='bg-amber-100 m-2'
                                    onDrop={(e) => handleDrop(e, container)}
                                    onDragOver={handleOver}>
                                    <h2 className='font-bold mb-2'>{container}</h2>
                                    {Data[container].map((item, ind) => {
                                        return (
                                            <div
                                                key={ind}
                                                draggable
                                                onDragStart={(e) => handleDrag(e, container, item)}
                                                onDragEnd={(e) => handleDragEnd(e)}
                                                className='bg-white p-2 m-3'>{item}</div>
                                        )
                                    })}
                                </div>
                        )
                    })
                }
            </div>
        </div>
    )
}

export default Drag
