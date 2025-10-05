import React from 'react'
import background from '../assets/hero.png'
import Header_component from './Header_component'


const Home = () => {
  return (
     <div id='home' className='w-screen h-screen relative overflow-hidden bg-[#08003ab3] z-10'>
      <img
        className='w-full h-full object-cover absolute top-0 left-0 z-0 opacity-30'
        src={background}
        alt='Background'
      />

      {/* header */}
     <Header_component/>
     {/* home screen */}
     <div className='w-full flex justify-center items-center h-full font-bold'>

        <div className='text-white max-w-[800px] items-center text-center z-50 space-y-5'>
            <h1 className='lg:text-6xl text-[50px] lg:px-0 px-[20px] font-bold' >We Ensure better education for a better world</h1>
             
             <p className='lg:text-[20px] text-[18px] font-semibold'>Our cutting-edge curriculum is designed to empower students with the knowledge, skills, and experiences needed to excel in the dynamic field of education</p>
             <button className='rounded-full bg-white text-black px-5 text-[20px] py-2'>Explore more</button>
        </div>
        
     </div>
    </div>
  )
}

export default Home