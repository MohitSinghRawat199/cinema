import React from 'react'

const Shimmerui = () => {
    return (
        <div className=' flex flex-wrap justify-center gap-4'>
            {
                Array(30).fill(null).map((_, index) => {
                    return (
                        <div className='flex flex-col justify-center items-center w-[300px] h-[300px] border-2 border-black' key={index}>
                            <div className='h-[210px] w-[210px] bg-gray-300 rounded-2xl'></div>
                            <p className='h-[20px] bg-gray-300 mt-2 rounded-2xl w-[100px]'></p>
                        </div>
                    )
                })
            }
        </div>
    )
}

export default Shimmerui
