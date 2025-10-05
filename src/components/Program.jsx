import React, { useState } from 'react';
import image1 from '../assets/program-1.png';
import image2 from '../assets/program-2.png';
import image3 from '../assets/program-3.png';
import icon1 from '../assets/program-icon-1.png';
import icon2 from '../assets/program-icon-2.png';
import icon3 from '../assets/program-icon-3.png';
import { motion, AnimatePresence } from 'framer-motion';

const Program = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const cards = [
    { image: image1, icon: icon1, label: 'Graduation Degree' },
    { image: image2, icon: icon2, label: 'Master Degree' },
    { image: image3, icon: icon3, label: 'Post Degree' },
  ];

  return (
    <div id='program' className='w-[80%] m-auto py-[40px] text-center'>
      <span className='text-blue-700 text-[20px] font-bold'>OUR PROGRAM</span>
      <h1 className='text-[40px] font-bold'>What We Offer</h1>

      <div className='my-[50px] grid md:grid-cols-3  grid-cols-1 gap-[30px]'>
        {cards.map((card, index) => (
          <div
            key={index}
            className='relative cursor-pointer'
            onMouseEnter={() => setHoveredCard(index)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <img className='rounded-[5%]' src={card.image} alt='Program' />

            <AnimatePresence>
              {hoveredCard === index && (
                <motion.div
                  initial={{ opacity: 0, y: 100 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.5 }}
                  className='absolute top-1/3 left-1/3 z-50 text-center  bg-opacity-60 p-4 rounded'
                >
                  <img src={card.icon} alt='Icon' />
                  <p className='text-white font-semibold'>{card.label}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Program;
