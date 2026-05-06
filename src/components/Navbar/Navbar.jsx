import React, { useState } from 'react'
import logo from '../../assets/logo.png'
import Container from '../Layout/Container'
import { FaArrowRight } from "react-icons/fa6";
import { GiHamburgerMenu } from "react-icons/gi";

function Navbar() {
    const [show, setShow] = useState(false)
    return (
        <section className=' bg-[#0F2A5C] md:rounded-[99px]'>
            <Container>
                <div className='md:flex justify-between items-center'>
                    <div className='flex justify-between items-center'>
                        <img src={logo} alt="" className='w-[162px] h-[56px] py-4 pl-8' />
                        <div className='text-white'>
                            <GiHamburgerMenu onClick={() => setShow(!show)} size={24} />
                        </div>
                    </div>
                    <div>
                        <ul className='hidden md:flex md:gap-10'>
                            <li><a href="" className='font-poppins font-medium text-[16px] leading-[150%] text-[#F5FBFF]'>Home</a></li>
                            <li><a href="" className='font-poppins font-medium text-[16px] leading-[150%] text-[#F5FBFF]'>How it works</a></li>
                            <li><a href="" className='font-poppins font-medium text-[16px] leading-[150%] text-[#F5FBFF]'>Why choose us</a></li>
                            <li><a href="" className='font-poppins font-medium text-[16px] leading-[150%] text-[#F5FBFF]'>Pricing Plan</a></li>
                            <li><a href="" className='font-poppins font-medium text-[16px] leading-[150%] text-[#F5FBFF]'>Privacy Core</a></li>
                        </ul>
                    </div>
                    <div className='hidden md:block gap-2 py-2 pr-4'>
                        <button className='font-poppins font-medium rounded-[99px] text-[18px] leading-[150%] text-white bg-[#02B71F] py-4 px-8 flex items-center gap-2'>Get Started
                            <FaArrowRight className='text-white' />
                        </button>
                    </div>
                </div>
                {
                    show &&
                    <div className='text-center mx-auto'>
                        <div className='md:flex justify-center items-center'>
                            <div className='hidden'>
                                <img src={logo} alt="" className='w-[162px] h-[56px] py-4 pl-8' />
                            </div>
                            <div>
                                <ul className='md:flex gap-20 my-7'>
                                    <li><a href="" className='font-poppins font-medium text-[22px] leading-[150%] text-[#F5FBFF]'>Home</a></li>
                                    <li><a href="" className='font-poppins font-medium text-[22px] leading-[150%] text-[#F5FBFF]'>How it works</a></li>
                                    <li><a href="" className='font-poppins font-medium text-[22px] leading-[150%] text-[#F5FBFF]'>Why choose us</a></li>
                                    <li><a href="" className='font-poppins font-medium text-[22px] leading-[150%] text-[#F5FBFF]'>Pricing Plan</a></li>
                                    <li><a href="" className='font-poppins font-medium text-[22px] leading-[150%] text-[#F5FBFF]'>Privacy Core</a></li>
                                </ul>
                            </div>
                            <div className='gap-2 pb-6 flex justify-center'>
                                <button className='font-poppins font-medium rounded-[99px] text-[18px] leading-[150%] text-white bg-[#02B71F] py-4 px-8 flex items-center gap-2'>Get Started
                                    <FaArrowRight className='text-white' />
                                </button>
                            </div>
                        </div>
                    </div>
                }
            </Container>
        </section>
    )
}

export default Navbar