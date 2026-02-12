import React from 'react'
import { NavLink } from 'react-router'

function NavBar() {
  return (
    <div className='flex gap-7 justify-center items-center p-8 h-10 bg-gray-400 text-orange-300 shadow-xl/30 font-bold'>
        <NavLink to="/" className='border-1 p-2 bg-gray-500 hover:bg-amber-500 rounded-4xl duration-500 hover:translate-1 hover:text-white'>Home</NavLink>
        <NavLink to="register" className='border-1 p-2 bg-gray-500 hover:bg-amber-500 rounded-4xl duration-500 hover:translate-1 hover:text-white'>Register</NavLink>
        <NavLink to="post" className='border-1 p-2 bg-gray-500 hover:bg-amber-500 rounded-4xl duration-500 hover:translate-1 hover:text-white'>Post</NavLink>
    </div>
  )
}

export default NavBar