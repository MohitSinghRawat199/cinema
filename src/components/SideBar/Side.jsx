import React, { useState } from 'react'

const Side = () => {
    const [isVisible, setisVisible] = useState(true);
    return (
        <div className='bg-gray-600 h-screen w-[200px]'>
            <button 
            onClick={()=>setisVisible(prev=>!prev)}
            className='border-black border-2 p-1'>Open</button>
            {isVisible && <ol>
            <li>section1</li>
            <li>section2</li>
            <li>section3</li>
            <li>section4</li>
            <li>section5</li>
            </ol>}

        </div>
    )
}

export default Side
