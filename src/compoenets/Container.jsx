import React from 'react'

function Container() {
  return (
    <div className='bg-black flex flex-col pl-10 pt-10 pb-20 text-white gap-9 '>
      
      <img
        className='w-40 h-40 mt-30 rounded-xl self-start'
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_me7OEPZ1Bl8fASvnnH8bXaKL2Sx-ORRkDg&s"
        alt=""
      />

      <h1 className='self-start font-extrabold text-4xl'>HI, I'M NIRANJAN V</h1>

      <p className='font-serif'>
        Lorem ipsum dolor sit amet consectetur adipisicing elit.<br />
        Nihil rem quidem sint aliquam! Repellat deserunt voluptatem enim?
      </p>

      <button className='bg-blue-600 text-white px-4 py-3 rounded-2xl self-start'>
        Contact Me
      </button>
    </div>
  )
}

export default Container
