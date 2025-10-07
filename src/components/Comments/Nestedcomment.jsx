import React, { useEffect, useState } from 'react'
// import Data from '../Utils/constants';
import Comment from './Comment';

const Nestedcomment = () => {
    const [Data, setData] = useState([]);
    // console.log(Data);
    const fatchData = async () => {
        let res = await fetch('https://dummyjson.com/comments');
        let data = await res.json();
        // console.log(data);
        setData(data);
    }
    useEffect(() => {
        fatchData();
    },[]);

    if (!Data.comments) return <p>Loading comments...</p>;

    return (
        <div className='ml-5 border-l-2 border-gray-300 pl-5'>
            <Comment comments={Data.comments} />
        </div>
    )
}

export default Nestedcomment
