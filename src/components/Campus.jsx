import React from 'react'
import gallery1 from '../assets/gallery-1.png'
import gallery2 from '../assets/gallery-2.png'
import gallery3 from '../assets/gallery-3.png'
import gallery4 from '../assets/gallery-4.png'

const Campus = () => {
  return (
    <div id='campus' className='w-[80%] m-auto text-center'>
      
      <span className='text-blue-700 text-[20px] font-bold'> GALLERY</span>
      <h1 className='text-[40px] font-bold'>Campus Photos</h1>
      <div className='grid lg:grid-cols-4 sm:grid-cols-2  grid-cols-1 my-[60px] gap-[30px]'>
        <img className='rounded-[5%] w-[300px]' src={gallery1}/>
        <img className='rounded-[5%] w-[300px]' src={gallery2}/>
        <img className='rounded-[5%] w-[300px]' src={gallery3}/>
        <img className='rounded-[5%] w-[300px]' src={gallery4}/>
      </div>

      <button className='text-white px-4 py-2 rounded-full bg-blue-800 mb-[50px]'>See more here</button>
      
    </div>
  )
}

export default Campus