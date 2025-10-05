import React from 'react'
import logo from '../assets/logo.png'
import menu from '../assets/menu-icon.png'
import { Link } from 'react-router-dom'

const Header_component = () => {
  return (
    <div className='lg:w-[80%] w-[90%] sticky items-center h-[80px] m-auto z-20 flex justify-between text-white'>
      <div>
        <img className='w-[180px]' src={logo} />
      </div>

      {/* on desktop*/}
      <ul className=' hidden w-[70%] lg:flex items-center font-semibold justify-between  text-[20px]'>
        <li><a href='#home'>Home</a>
        </li>
        <li><a href='#program'>Program</a></li>
        <li><a href='#about'>About us</a></li>
        <li><a href='#campus'>Campus</a></li>
        <li><a href='#testimonials'>Testimonials</a></li>
        <button className='rounded-full bg-white text-black px-3 py-2'><a href='#contact'>Contact us</a></button>
      </ul>

      {/* on mobile */}

      <div className='lg:hidden block'>
        <img className='w-[30px]' src={menu} />
      </div>



    </div>
  )
}

export default Header_component