import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Star from './components/Star'
import Otp from './components/Otp'
import Toast from './components/Toast'
import Progress from './components/Progress'
import Board from './components/Board'
import Shimmer from './components/ShimmerUI/Shimmer'
import { BrowserRouter, Route, Routes } from 'react-router'
import Authentication from './components/Authentication'
import About from './components/ShimmerUI/About'
import Accordian from './components/ShimmerUI/Accordian/Accordian'
import Nestedcomment from './components/Comments/Nestedcomment'
import Slider from './components/slider/Slider'
import Pagination from './components/Pagination'
import Dragable from './components/Dragable/dragable'
import SideBar from './components/SideBar/SideBar'
import Tic from './components/tic_toe/tic'
import Quetion from './components/Interview/Quetion'
import Drag from './components/drag/Drag'
// import Chat from './components/Chat/Chat'

function App() {
  const [Lang,setLang]=useState("Eng");

  return (
    <div>
      <div className='flex justify-between p-4 border-b-2 mb-4 border-black'>
        <div className=''>
          <a href="/">Home</a>
        </div>
        <div className='text-lg font-bold'>
          <a href='/Toast'>Toast</a>
          <a href='/Otp' className='ml-4'>Otp</a>
          <a href='/Progress' className='ml-4'>Progress</a>
          <a href='/Board' className='ml-4'>Board</a>
          <a href='/about' className='ml-4'>About</a>
          <a href='/Accordian' className='ml-4'>Accordian</a>
          <a href="/Slider" className='ml-4'>Slider</a>
          <a href="/Nestedcomment" className='ml-4'>NestedComment</a>
          <a href='/Pagination' className='ml-4'>Pagination</a>
          <a href='/Dragable' className='ml-4'>Dragable</a>
          <select value={Lang} onChange={(e)=>{setLang(e.target.value)}}  className='ml-4 border-2 border-black rounded'>
            <option value="Eng">English</option>
            <option value="Hin">Hindi</option>
            <option value="Mar">Marathi</option>
            <option value="Kan">Kannada</option>
            <option value="Tam">Tamil</option>
            <option value="Tel">Telugu</option>
          </select>
        </div>
      </div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Shimmer />} />
          <Route element={<Authentication/>}>
           <Route path="/Toast" element={<Toast />} />
           <Route path="/Otp" element={<Otp />} />
          </Route>
          
          <Route path="/Progress" element={<Star />} />
          <Route path="/Board" element={<Board />} />
          <Route path="/about" element={<About Lang={Lang}/>} />
          <Route path="/Accordian" element={<Accordian/>} />
          <Route path="/Nestedcomment" element={<Nestedcomment/>} />
          <Route path="/Slider" element={<Slider/>}/>
          <Route path="/Pagination" element={<Pagination/>} />
          <Route path='/Dragable' element={<Dragable/>}/>
          <Route path="/Sidebar" element={<SideBar/>}/>
          <Route path="/tic" element={<Tic/>}/>
          <Route path="/Quetion" element={<Quetion/>}/>
          <Route path="/drag" element={<Drag/>}/>
          {/* <Route path="/Chat" element={<Chat/>}/> */}
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
