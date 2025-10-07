import React from 'react'

const Star = () => {
const [Index, setIndex] = React.useState(null);
const [hoverIndex, setHoverIndex] = React.useState(null);
const handleClick = (starValue) => {
    if(Index === starValue){
        setIndex(null);
        return;
    }
    setIndex(starValue);
};

    return (
        <div className='flex justify-center items-center h-screen'>
            {
                new Array(5).fill(0).map((_, index) => {
                    let starValue = index + 1;
                    return (
                        <span key={index} className='text-6xl cursor-pointer'>
                            <span onClick={()=>handleClick(starValue)} 
                            onMouseEnter={()=>setHoverIndex(starValue)}
                            onMouseLeave={()=>setHoverIndex(null)}
                            className={(hoverIndex || Index)>index?"text-amber-700":""}>
                            &#9733;</span>
                        </span>
                    )
                })
            }
        </div>
    )
}

export default Star
