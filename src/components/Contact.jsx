import React from 'react'
import msg from '../assets/msg-icon.png'
import phone from '../assets/phone-icon.png'
import mail from '../assets/mail-icon.png'
import location from '../assets/location-icon.png'


const Contact = () => {
  return (
    <div id='contact' className='w-[80%] m-auto py-[40px]'>
      <div className='text-center'>
        <span className='text-blue-700 text-[20px] font-bold'>Contact us</span>
        <h1 className='text-[40px] font-bold'>Get in Touch</h1>
      </div>

      {/* left component*/}

      <div className=' xl:flex justify-around my-[50px]'>
        <div>
          <span className='flex gap-[30px] my-[30px]'>
            <h1 className='text-[24px] font-bold'>Send us a message</h1>
            <img className='w-[50px]' src={msg} />
          </span>

          <p className='text-gray-500 max-w-[500px]'>Feel free to reach out through contact form or find our contact information below. Your feedback, questions, and suggestions are important to us as we strive to provide exceptional service to our university community.</p>

          <span className='max-w-[350px] my-[20px] text-gray-500 flex gap-[20px]'>
            <img className='w-[40px]' src={mail} />
            <p>Contact@GreatStack.dev</p>
          </span>

          <span className='max-w-[350px] text-gray-500 flex gap-[20px]'>
            <img className='w-[40px]' src={phone} />
            <p>+1 123-456-7890</p>
          </span>

          <span className='max-w-[350px] my-[20px] text-gray-500 flex gap-[20px]'>
            <img className='w-[40px]' src={location} />
            <p>77 Massachusetts Ave, Cambridge
              MA 02139, United States</p>
          </span>

        </div>

        {/* right component */}

        <form className="xl:w-[50%] mx-auto">
          <div className="mb-5">
            <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your name</label>
            <input type="name" id="name" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm  focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Enter your name" required />
          </div>

          <div className="mb-5">
            <label htmlFor="phone" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your phone</label>
            <input type="text" id="phone" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm  focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Enter you phone number" required />
          </div>



          <div className="mb-5">
            <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your email</label>
            <input type="email" id="email" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm  focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="name@flowbite.com" required />
          </div>


          <label htmlFor="message" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Write your message here</label>
          <textarea id="message" rows="4" className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Enter your message here"></textarea>




          <div className='text-center my-[30px]'>
            <button type="submit" className="text-white  bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-full text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Submit here</button>
          </div>

        </form>


      </div>



    </div>
  )
}

export default Contact