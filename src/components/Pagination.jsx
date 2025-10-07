import React, { useEffect, useState } from 'react'
import PaginationCard from './PaginationCard';

const Limit = 100;

const Pagination = () => {
    const [Products, setProducts] = useState([]);
    const [Page, setPage] = useState(0);

    let PageSize =  Math.ceil(Products.length / 10);
    let Start = Page * 10;
    let End = Start + 10;

    console.log(Products);

    const getProducts = async () => {
        let Data = await fetch(`https://dummyjson.com/products?limit=${Limit}&select=description,price,title,rating,thumbnail`);
        let json = await Data.json();
        // console.log(json.products);
        setProducts(json.products);
    }

    useEffect(() => {
        getProducts();
    }, [])
    return (
        <div>
            <div className='flex flex-wrap justify-center'>
                {
                    Products.slice(Start, End).map((cardItem, index) => {
                        return (
                            <div key={index}>
                                <PaginationCard {...cardItem} />
                            </div>
                        )
                    })
                }
            </div>

            <div className='flex justify-center items-center cursor-pointer'>
                {
                    Page>0 && <div
                    onClick={() => setPage(prev => prev - 1)}
                    className='text-2xl text-white bg-gray-800 p-2 rounded-2xl flex items-center'>{"<"}</div>
                }
                <div>{new Array(PageSize).fill(0).map((_, index) => {
                    return (
                        <span
                            onClick={() => setPage(index)}
                            className={` bg-black m-2 p-3 rounded-2xl ${index == Page ? " bg-white text-black border-2 border-black" : "text-white"}`}>{index+1}</span>
                    )
                })}</div>
                {
                 Page < PageSize-1 && <div 
                 onClick={() => setPage(prev => prev + 1)}
                 className='text-2xl text-white bg-gray-800 p-2 rounded-2xl flex justify-center items-center'>{">"}</div>
            
                }
                </div>
        </div>
    )
}

export default Pagination
