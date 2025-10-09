const CheckWinner=(board,size)=>{
     
//  Check for row

for(let i =0;i<size;i++)
{
    let symbol = board[i][0];
    let Winner = symbol;
    if(symbol)
    {
      for(let j=1;j<size;j++)
      {
        if(board[i][j]!=symbol)
        {
            
            symbol = false;
            break;
        }
      }

      if(symbol)
      {
        return Winner;
      }
    }
}

//Check col
for(let j =0;j<size;j++)
{
    let symbol = board[0][j];
    let Winner = symbol;
    if(symbol)
    {
      for(let i=1;i<size;i++)
      {
        if(board[i][j]!=symbol)
        {
            
            symbol = false;
            break;
        }
      }

      if(symbol)
      {
        return Winner;
      }
    }
}


let symbol=board[0][0];
let Winner= symbol;
for(let i =0;i<size;i++)
{
      if(board[i][i]!==symbol)
      {
        symbol=false;
        break;
      }
}
if(symbol)
{
    return Winner;
}

// anti diagonal
symbol=board[0][size-1]
Winner = symbol;
for(let i =0;i<size;i++)
{
        if(symbol!== board[i][size-i-1])
        {
            symbol=false;
            break;
        }
}
if(symbol)
{
    return Winner;
}







return null;


}



export default CheckWinner;