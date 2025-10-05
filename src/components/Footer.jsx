import React from 'react'

const Footer = () => {
  return (
    <div className='w-[80%] m-auto border-t-2 py-3 mb-4 text-[18px] text-gray-500 flex justify-between' >
     <p>© 2024 Edusity. All rights reserved.</p>

     <div className='flex justify-between w-[300px]'>

        <a href='#'>Terms of Services</a>
        <a href='#'>Privacy Policy</a>

     </div>
    </div>
  )
}

export default Footer