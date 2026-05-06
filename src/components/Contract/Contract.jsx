import React from 'react'
import Container from '../Layout/Container'
import contract from '../../assets/contract.png'
import contractOverlay from '../../assets/contractOverlay.png'
import { FaArrowRight } from "react-icons/fa6";

const Contract = () => {
  return (
    <div className='bg-[#F2FAFF] py-[80px] md:py-[120px]'>
        <Container>
            <div className='relative'>
                <img src={contract} alt=""  className='w-full h-[300px] md:h-full object-cover'/>
                <div className='absolute w-full h-[300px] md:h-full left-0 top-0'>
                    <img src={contractOverlay} alt="" />
                </div>
                <div className='absolute left-1/2 bottom-1/2 -translate-x-1/2 translate-y-1/2 text-white text-center'>
                    <h2 className='font-semibold text-[21px] md:text-[48px] leading-[130%]'>Get Started with <br/> CQD Today!</h2>
                <p className='text-[11px] md:text-base leading-[150%] mb-[48px] mt-4'>Choose your ideal subscription package
and start sharing <br/> today for affordable,
high-quality cleaning services.</p>
                     <div className='gap-2 py-2 pr-4 flex justify-center'>
                                    <button className='font-poppins font-medium rounded-[99px] text-[9px] md:text-[18px] leading-[150%] text-white bg-[#02B71F] py-4 px-8 flex items-center gap-2'>Contact Us Now
                                        <FaArrowRight  className='text-white'/>
                                    </button>
                                </div>
                </div>
            </div>
        </Container>
    </div>
  )
}

export default Contract