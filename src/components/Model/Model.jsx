import React from 'react'
import Container from '../Layout/Container'
import model1 from '../../assets/model1.png'
import model2 from '../../assets/model2.png'
import model3 from '../../assets/model3.png'
import model4 from '../../assets/model4.png'
import { FaArrowRight } from "react-icons/fa6";

const Model = () => {
    return (
        <div className='bg-[linear-gradient(181deg,rgba(34,193,195,1)_-16%,rgba(219,241,255,1)_-64%)] pt-[120px] pb-[100px] md:pb-[227px]'>
            <Container>
                <div>
                    <h5 className='font-medium text-[18px] leading-[150%] text-[#0459E5]'>Why choose us
                    </h5>
                    <h2 className='font-semibold text-[35px] md:text-[48px] leading-[130%] mt-4 mb-[48px] text-[#0F2A5C]'>Why Choose CQD’s <br />
                        Subscription-Sharing Model?
                    </h2>
                </div>
                <div>
                    <div className='md:flex gap-[32px] mb-8'>
                        <div className='flex gap-6 bg-white rounded-[24px] p-6 md:w-[50%] mb-6 md:mb-0'>
                            <img src={model1} alt="" />
                            <div>
                                <h2 className='font-semibold text-[20px] leading-[150%] text-[#0F2A5C] mb-2'>Affordable</h2>
                                <p className='text-base leading-[150%] text-[#5B6477]'>Share the cost for
                                    high-quality
                                    cleaning services.</p>
                            </div>
                        </div>
                        <div className='flex gap-6 bg-white rounded-[24px] p-6 md:w-[50%] mb-6 md:mb-0'>
                            <img src={model2} alt="" />
                            <div>
                                <h2 className='font-semibold text-[20px] leading-[150%] text-[#0F2A5C] mb-2'>Flexible</h2>
                                <p className='text-base leading-[150%] text-[#5B6477]'>Select the package
                                    and services that
                                    best meet your
                                    needs.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className='md:flex gap-[32px]'>
                        <div className='flex gap-6 bg-white rounded-[24px] p-6 md:w-[50%] mb-6 md:mb-0'>
                            <img src={model3} alt="" />
                            <div>
                                <h2 className='font-semibold text-[20px] leading-[150%] text-[#0F2A5C] mb-2'>Efficient</h2>
                                <p className='text-base leading-[150%] text-[#5B6477]'>Minimize travel
                                    time and costs
                                    with a 10-mile
                                    matching radius.
                                </p>
                            </div>
                        </div>
                        <div className='flex gap-6 bg-white rounded-[24px] p-6 md:w-[50%] mb-6 md:mb-0'>
                            <img src={model4} alt="" />
                            <div>
                                <h2 className='font-semibold text-[20px] leading-[150%] text-[#0F2A5C] mb-2'>Quality</h2>
                                <p className='text-base leading-[150%] text-[#5B6477]'>Work with fully
                                    trained professionals
                                    dedicated to
                                    excellence.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                 <div className='gap-2 py-2 pr-4 flex justify-center mt-[48px]'>
                                <button className='font-poppins font-medium rounded-[99px] text-[18px] leading-[150%] text-white bg-[#02B71F] py-4 px-8 flex items-center gap-2'>Get Started
                                    <FaArrowRight  className='text-white'/>
                                </button>
                            </div>
            </Container>
        </div>
    )
}

export default Model