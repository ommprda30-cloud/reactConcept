import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='w-screen h-20 bg-gradient-to-r from-cyan-500 to-fuchsia-500 flex items-center justify-around p-3 text-white'>
      
      
      <div className='w-[15%] h-full flex items-center justify-center font-extrabold text-3xl font-serif tracking-widest'>
        Logo
      </div>

    
      <ul className='w-[40%] h-full flex items-center justify-around'>
        <li className='p-2 hover:underline cursor-pointer rounded-lg capitalize text-lg font-bold'>
          <Link to="/home">home</Link>
        </li>
        <li className='p-2 hover:underline cursor-pointer rounded-lg capitalize text-lg font-bold'>
          <Link to="/about">about</Link>
        </li>
        <li className='p-2 hover:underline cursor-pointer rounded-lg capitalize text-lg font-bold'>
          <Link to="/project">project</Link>
        </li>
        <li className='p-2 hover:underline cursor-pointer rounded-lg capitalize text-lg font-bold'>
          <Link to="/contact">contact</Link>
        </li>
      </ul>

      
      <div>
        <button className='bg-amber-200 px-5 py-2.5 rounded-lg hover:bg-blue-600 hover:cursor-pointer hover:underline text-2xl text-black font-semibold'>
          Login
        </button>
      </div>

    </div>
  )
}

export default Navbar