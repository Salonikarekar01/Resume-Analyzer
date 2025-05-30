"use client"
import React from 'react'
import Button from './Nav_Buttons'

const Navbar = () => {
  return (
    <nav className='w-full top-0 flex justify-between h-16 bg-purple-300 px-10'>
     <div className="font-bold my-auto text-purple-900 text-2xl ">AI Resume Analyzer</div> 
     <div className="flex justify-center items-center gap-2 ">
        {/* <Button text="Login" />
        <Button text="Sign up" /> */}
     </div>
    </nav>
  )
}

export default Navbar
