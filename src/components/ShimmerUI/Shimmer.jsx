import React, { useEffect, useState } from 'react'
import Card from './Card';
import Shimmerui from './Shimmerui';

const Shimmer = () => {
    const [data, setData] = useState([]);
    const [showShimmer, setShowShimmer] = useState(false);
    const [isfatching, setIsfetching] = useState(false);

    let cardData = async () => {
        if (isfatching) return;
        setShowShimmer(true);
        setIsfetching(true);
        try {
            let data = await fetch("https://meme-api.com/gimme/wholesomememes/20");
            let json = await data.json();
            setData(prev => [...prev, ...json.memes]);
        } catch (err) {
            console.log(err);
        }
        setShowShimmer(false);
        setIsfetching(false);
        console.log(json.memes);
    }

    let handleScroll = () => {
        if (window.scrollY + window.innerHeight >= document.body.scrollHeight - 50) {
            console.log("fetching more data");
            cardData();
        }
    }
    useEffect(() => {
        cardData();
        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
            setData([]);
            setShowShimmer(false);
        }
    }, []);
    return (
        <div>
            {!data.length ? <Shimmerui /> :
                <div className='flex flex-wrap justify-center gap-4'>
                    {
                        data.map((item, index) => {
                            return (
                                <div key={index} className='w-[300px] h-[300px] border-2 border-black p-2'>
                                    <Card url={item.url} title={item.title} />
                                </div>
                            )
                        })
                    }
                </div>
            }
            {showShimmer && <Shimmerui />}
        </div>

    )
}

export default Shimmer
