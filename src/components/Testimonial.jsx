import React from 'react'
import user1 from '../assets/user-1.png'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";



const Testimonial = () => {
  const data = [
    {
      image: user1,
      name: "Emily Williams",
      place: "Edusity, USA",
      details: "Choosing to pursue my degree at Edusity was one of the best decisions I've ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations."
    },
    {
      image: user1,
      name: "Emily Williams",
      place: "Edusity, USA",
      details: "Choosing to pursue my degree at Edusity was one of the best decisions I've ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations."
    },
    {
      image: user1,
      name: "Emily Williams",
      place: "Edusity, USA",
      details: "Choosing to pursue my degree at Edusity was one of the best decisions I've ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations."
    },
    {
      image: user1,
      name: "Emily Williams",
      place: "Edusity, USA",
      details: "Choosing to pursue my degree at Edusity was one of the best decisions I've ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations."
    },
  ]

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 2, // Adjust based on screen size
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 1 },
      },
    ],
  };
  return (

    <div className="w-[80%] m-auto mb-[50px] my-[30px] text-center">
      <span className="text-blue-700 text-[20px] font-bold">TESTIMONIALS</span>
      <h1 className="text-[40px] font-bold mb-[50px]">What Student Says</h1>

      <Slider {...settings}>
        {data.map((item, index) => (
          <div key={index} className="px-[20px] py-[20px] ml-[20px]"> {/* 👈 10px left + 10px right = 20px total gap */}
            <div className="p-7 rounded shadow-lg bg-white">
              <div className="flex gap-[10px] mb-4">
                <img
                  className="rounded-full border-2 border-blue-700 w-[60px] h-[60px]"
                  src={item.image}
                  alt={item.name}
                />
                <div>
                  <p className="text-blue-700 text-[20px] font-bold">{item.name}</p>
                  <p className="text-gray-500">{item.place}</p>
                </div>
              </div>
              <p className="text-gray-500">{item.details}</p>
            </div>
          </div>
        ))}
      </Slider>


    </div>
  );
};

export default Testimonial;