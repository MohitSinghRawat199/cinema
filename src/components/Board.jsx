import React, { use, useEffect, useRef, useState } from 'react'

const Board = ({ length = 4 }) => {
    const [grid, setgrid] = useState(new Array(3).fill(null).map(() => new Array(3).fill(false)));
    const [locked,setLocked] = useState(false);
    //   console.log(grid[0][0]);

    const ref = useRef([]);
    const TimeRef = useRef([]);

    const HandleCLick = (rowIndex, colIndex, flag) => {
        if(locked){
            return;
        };
        if (grid[rowIndex][colIndex] && flag) return;
        // console.log(rowIndex, colIndex);
        setgrid(prev => {
            const newGrid = prev.map((row, Index) => [...row]);
            newGrid[rowIndex][colIndex] = flag;
            if (flag) {
                ref.current.push([rowIndex, colIndex]);
            }
            return newGrid;
        })
    }

    useEffect(() => {
        if (ref.current.length === 9) {
            setLocked(true);
            ref.current.forEach(([rowIndex, colIndex], index) => {
                TimeRef.current[index] = setTimeout(() => {
                    HandleCLick(rowIndex, colIndex, false);
                                    if(index === ref.current.length-1){
                    ref.current = [];
                    setLocked(false);
                }
                }, 1000 * (index + 1));

            });
        }
    }, [grid]);

    useEffect(() => {
        return () => {
            TimeRef.current.forEach((id) => { clearTimeout(id) });
            // setLocked(false);
        }
    }, []);
    return (
        <div>
            {
                grid.map((row, rowIndex) => {

                    return (
                        <div className='flex' key={rowIndex}>
                            {row.map((cell, colIndex) => {
                                return (
                                    <div
                                        onClick={() => HandleCLick(rowIndex, colIndex, true)}
                                        className={`border-2 w-[60px] h-[60px] m-1 ${cell ? 'bg-green-500' : 'bg-amber-100'}`}
                                    ></div>
                                )
                            })
                            }
                        </div>
                    )
                })
            }

        </div>
    )
}

export default Board
