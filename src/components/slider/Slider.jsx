import React, { useEffect, useState } from 'react'

const Slider = () => {

    let slider = [
        {
            "image": "https://picsum.photos/800/400?random=1",
            "caption": "Explore the mountains",
            "alt": "Mountain landscape"
        },
        {
            "image": "https://picsum.photos/800/400?random=2",
            "caption": "Serene lakeside view",
            "alt": "Lakeside scenery"
        },
        {
            "image": "https://picsum.photos/800/400?random=3",
            "caption": "Sunset over the ocean",
            "alt": "Ocean sunset"
        },
        {
            "image": "https://picsum.photos/800/400?random=4",
            "caption": "Sunset over the ocean",
            "alt": "Ocean sunset"
        }, {
            "image": "https://picsum.photos/800/400?random=4",
            "caption": "Sunset over the ocean",
            "alt": "Ocean sunset"
        }, {
            "image": "https://picsum.photos/800/400?random=6",
            "caption": "Sunset over the ocean",
            "alt": "Ocean sunset"
        }
    ]

    const [activeIndex, setActiveIndex] = useState(1);


    const handleNext = () => {
        setActiveIndex(prev => (prev + 1) % slider.length);
    }
    const handleprev = () => {
        if (activeIndex > 0) {
            setActiveIndex(prev => prev - 1);
        }
        else {
            return;
        }
    }
    useEffect(() => {
        let Time = setInterval(() => {
            handleNext();
        }, 2000);
        return () => {
            clearInterval(Time);
        }
    }, []);

    return (
        <div className=''>
            <div className='flex justify-center items-center h-screen relative'>
                <div
                    onClick={() => handleprev()}
                    className='text-6xl font-bold h-[80px] bg-gray-300 text-red-400 cursor-pointer absolute left-1/4'>
                    {activeIndex > 0 && "<"}
                </div>

                <div className='flex flex-col justify-center items-center'>
                    <img src={slider[activeIndex].image} />
                    <h1 className='text-2xl text-orange-300'>{slider[activeIndex].caption}</h1>
                </div>
                <div
                    onClick={() => handleNext()}
                    className='text-6xl font-bold h-[80px] bg-gray-300 text-red-400 cursor-pointer absolute right-1/4'>
                    {">"}
                </div>
            </div>
        </div>
    )
}

export default Slider
