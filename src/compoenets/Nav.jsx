import React from 'react'
import { Link } from 'react-router-dom'

function Nav() {
  return (
    <div className=' fixed top-0 right-0 left-0 px-9 py-12 flex flex-row bg-black text-white'>
        <h3 className='ml-5 font-bold'>Portfolio</h3>

        <ul className='flex flex-row ml-220 gap-19 font-semibold'>
            <li>About</li>

           <li>Contact</li>
             <li>Projects</li>




        </ul>




      
    </div>
  )
}

export default Nav
