import React from 'react'
import about from '../assets/about.png'
import play from '../assets/play-icon.png'

const About = () => {
    return (
       <div id='about' className='w-[80%] m-auto flex flex-col-reverse xl:flex-row-reverse justify-between xl:gap-[10px] gap-0 space-y-8 items-center my-[30px] pb-[50px]'>

            <div className='rounded-[5%] relative   mt-[40px] max-w-[500px] '>
                <img className='rounded-[5%]' src={about} />
                <img className='absolute w-[60px] top-1/2 left-1/2 z-50' src={play} />
            </div>
            <div className='lg:w-[60%] w-full'>
                <h2 className='text-blue-700  text-[20px] font-bold'>ABOUT UNIVERSITY</h2>
                <h1 className='text-[50px] font-bold max-w-[700px]'>Nurturing Tomorrow's Leaders Today</h1>

                <div className='space-y-3'>
                    <p>Embark on a transformative educational journey with our university's comprehensive education programs. Our cutting-edge curriculum is designed to empower students with the knowledge, skills, and experiences needed to excel in the dynamic field of education.</p>
                    <p>With a focus on innovation, hands-on learning, and personalized mentorship, our programs prepare aspiring educators to make a meaningful impact in classrooms, schools, and communities.</p>
                    <p>Whether you aspire to become a teacher, administrator, counselor, or educational leader, our diverse range of programs offers the perfect pathway to achieve your goals and unlock your full potential in shaping the future of education.</p>
                </div>

            </div>
        </div>
    )
}

export default About