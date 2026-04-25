import React from 'react'
import logo from '../../assets/logo.png'
import Container from '../Layout/Container'
import { FaArrowRight } from "react-icons/fa6";

function Navbar() {
  return (
    <section className=' bg-[#0F2A5C] rounded-[99px]'>
        <Container>
            <div className='flex justify-between items-center'>
            <div>
                <img src={logo} alt=""   className='w-[162px] h-[56px] py-4 pl-8'/>
            </div>
            <div>
                <ul className='flex gap-10'>
                    <li><a href=""  className='font-poppins font-medium text-[16px] leading-[150%] text-[#F5FBFF]'>Home</a></li>
                    <li><a href=""  className='font-poppins font-medium text-[16px] leading-[150%] text-[#F5FBFF]'>How it works</a></li>
                    <li><a href=""  className='font-poppins font-medium text-[16px] leading-[150%] text-[#F5FBFF]'>Why choose us</a></li>
                    <li><a href=""  className='font-poppins font-medium text-[16px] leading-[150%] text-[#F5FBFF]'>Pricing Plan</a></li>
                    <li><a href=""  className='font-poppins font-medium text-[16px] leading-[150%] text-[#F5FBFF]'>Privacy Core</a></li>
                </ul>
            </div>
            <div className='gap-2 py-2 pr-4'>
                <button className='font-poppins font-medium rounded-[99px] text-[18px] leading-[150%] text-white bg-[#02B71F] py-4 px-8 flex items-center gap-2'>Get Started
                    <FaArrowRight  className='text-white'/>
                </button>
            </div>
        </div>
        </Container>
    </section>
  )
}

export default Navbar