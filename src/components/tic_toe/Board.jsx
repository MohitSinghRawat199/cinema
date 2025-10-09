const Board = ({handleClick,board}) => {
  return (
    <div>
      
    {
        board.map((row,rowIndex)=>{
            return (
                <div className='flex'>
                    {
                row.map((cell,cellInd)=>{
                    return(
                        <div 
                        onClick={()=>handleClick(rowIndex,cellInd)}
                        className='border-2 border-amber-300 w-11 h-11 m-2 p-2 
                        cursor-pointer text-2xl text-amber-400
                        flex justify-center items-center font-bold'>{cell}</div>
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
