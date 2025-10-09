import React, { useState } from 'react'
import Board from './Board'
import CheckWinner from './CheckWinner'

const Tic = ({ size = 5 }) => {
  const [board, setboard] = useState(Array.from({ length: size }, () => {
    return new Array(size).fill(null);
  }));
  const [Turn, setTurn] = useState("X");
  const [Winner,setWinner]=useState(null);

  //   let status = 

  const handleClick = (rowIndex, cellInd) => {
    if (board[rowIndex][cellInd] || Winner) {
      return;
    }
    console.log(rowIndex, cellInd);
    let deepCopy = structuredClone(board);
    deepCopy[rowIndex][cellInd] = Turn;
    setboard(deepCopy);
    let WinnerPlayer = CheckWinner(deepCopy, size);
    if(WinnerPlayer){
      setWinner(WinnerPlayer);
    }

    console.log(Winner)
    setTurn(prev => prev === "X" ? "O" : "X");
  }
  return (
    <div>
      <div><Board handleClick={handleClick} board={board} /></div>
      <h1>{Winner?`Winner is ${Winner}`:Turn == "X" ? "Turn X" : " Turn O`"}</h1>
      <button
        className='border-3 border-black'
        onClick={() => {
          setboard(Array.from({ length: size }, () => new Array(size).fill(null)));
          setTurn("X");
          setWinner(null)
        }}
      >
        Reset
      </button>
    </div>
  )
}

export default Tic
