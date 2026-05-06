import React from 'react'
import Container from '../Layout/Container'
import hero from '../../assets/hero.png'
import overlay from '../../assets/overlay.png'
import { FaArrowRight } from "react-icons/fa6";
import { TiMediaPlayOutline } from "react-icons/ti";

const Hero = () => {
  return (
  <div className='relative mt-8'>
      <div className='bg-center bg-cover h-[793px] rounded-[24px]'
   style={{ backgroundImage: `url(${hero})` }}
    >
    </div>
    <img
    src={overlay}
    alt=""
    className="absolute top-0 left-0 w-full h-full object-cover rounded-[24px]"
  />
 <div className="absolute inset-0 z-20">
   <Container>
    <div className='font-poppins text-white'>
        <h1 className='font-semibold text-[50px] md:text-[56px] leading-[120%] pt-[130px] pb-6'>CQD's Interactive<br/>     Subscription Sharing <br/> Process</h1>
         <p className='font-medium text-[18px] md:text-[24px] leading-[150%] mb-[48px]'>Revolutionizing the Commercial
              Cleaning Industry in 2025</p>
       <div className='md:flex items-center gap-8'>
         <button className='font-poppins font-medium rounded-[99px] text-[18px] leading-[150%] text-white bg-[#02B71F] py-4 px-8 flex items-center gap-2'>Get Started
                    <FaArrowRight  className='text-white'/>
        </button>
        <div className='flex gap-4 mt-6 md:mt-0'>
          <div className='w-[59px] h-[59px] rounded-full bg-white flex justify-center items-center'>
            <TiMediaPlayOutline  className='text-black' size={28}/>
          </div>
          <button className='font-poppins font-medium rounded-[99px] text-[18px] leading-[150%] text-white flex items-center gap-2'>How we works
        </button>
        </div>
       </div>
  </div>
  </Container>
 </div>
  </div>
  )
}

export default Hero