import React, { useState } from 'react'

const Quetion = () => {
    const [series, setseries] = useState([]);


    const handleClick = (e) => {
           let value= e.target.value;
           const updated = series.filter((i)=>i!==value);
           updated.unshift(value);
           setseries(updated);
    }
    return (
        <div>
            <div>
                <button
                    value={"a"}
                    onClick={(e) => handleClick(e)}
                    className='border-2 border-blue-500 m-2 p-2'>a</button>
                <button
                    value={"b"}
                    onClick={(e) => handleClick(e)}
                    className='border-2 border-blue-500 m-2 p-2'>b</button>
                <button
                    value={"c"}
                    onClick={(e) => handleClick(e)}
                    className='border-2 border-blue-500 m-2 p-2'>c</button>
                <button
                    value={"d"}
                    onClick={(e) => handleClick(e)}
                    className='border-2 border-blue-500 m-2 p-2'>d</button>

            </div>
            <h2>{series.join("->")}</h2>
        </div>
    )
}

export default Quetion
