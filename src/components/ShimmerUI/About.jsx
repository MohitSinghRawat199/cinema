import React from 'react'
import Data from '../Utils/constants.jsx'   

const About = ({Lang}) => {
//   console.log(Language);
  return (
    <div className='m-4 p-4 border-2 border-black rounded flex flex-col items-center'>
        <h1 className='text-3xl font-bold underline'>{Data.Language[Lang].title}</h1>
        <p className='mt-4'>{Data.Language[Lang].About}</p>
    </div>
  )
}

export default About
