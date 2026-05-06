import React from 'react'
import Container from '../Layout/Container'
import bronze from '../../assets/bronze.png'
import silver from '../../assets/silver.png'
import gold from '../../assets/gold.png'

const Package = () => {
    return (
        <div className='py-[120px] text-center bg-[#F2FAFF]'>
            <Container>
                <div>
                    <h2 className='font-semibold text-[38px] md:text-[48px] leading-[130%] mb-[118px] text-[#0F2A5C]'>Choose the Package that <br /> Fits Your Needs
                    </h2>
                    <div className='md:flex gap-8 justify-center'>
                        <div className='relative rounded-[12px] pt-[120px] px-6 pb-6 bg-white hover:bg-[#0459E5] group mb-[100px] md:mb-0'>
                            <div className='absolute left-1/2 bottom-full -translate-x-1/2 translate-y-1/2'>
                                <img src={bronze} alt="" />
                            </div>
                            <h2 className='text-[#5B6477] text-2xl leading-[150% group-hover:text-white] group-hover:text-white'>Bronze Package</h2>
                            <h1 className='font-semibold text-[48px] leading-[130%] text-[#0459E5] mt-8 group-hover:text-white'>£1,100</h1>
                            <h3 className='font-medium text-[24px] leading-[150%] text-[#5B6477] mb-8 group-hover:text-white'>EX VAT</h3>
                            <p className='font-medium text-[24px] leading-[150%] text-[#0B75FF] border border-[#0B75FF] py-4 px-8 rounded-[12px] group-hover:text-white group-hover:bg-[#02B71F]'>Minimum 2 clients</p>
                        </div>
                        <div className='relative rounded-[12px] pt-[120px] px-6 pb-6 bg-white hover:bg-[#0459E5] group mb-[100px] md:mb-0'>
                            <div className='absolute left-1/2 bottom-full -translate-x-1/2 translate-y-1/2'>
                                <img src={silver} alt="" />
                            </div>
                            <h2 className='text-[#5B6477] text-2xl leading-[150%] group-hover:text-white'>Silver Package</h2>
                            <h1 className='font-semibold text-[48px] leading-[130%] text-[#0459E5] mt-8 group-hover:text-white'>£1,600</h1>
                            <h3 className='font-medium text-[24px] leading-[150%] text-[#5B6477] mb-8 group-hover:text-white'>EX VAT</h3>
                            <p className='font-medium text-[24px] leading-[150%] text-[#0B75FF] border border-[#0B75FF] py-4 px-8 rounded-[12px] group-hover:text-white group-hover:bg-[#02B71F]'>Minimum 3 clients</p>
                        </div>
                        <div className='relative rounded-[12px] pt-[120px] px-6 pb-6 bg-white hover:bg-[#0459E5] group'>
                            <div className='absolute left-1/2 bottom-full -translate-x-1/2 translate-y-1/2'>
                                <img src={gold} alt="" />
                            </div>
                            <h2 className='text-[#5B6477] text-2xl leading-[150%] group-hover:text-white'>Gold Package</h2>
                            <h1 className='font-semibold text-[48px] leading-[130%] text-[#0459E5] mt-8 group-hover:text-white'>£2,100</h1>
                            <h3 className='font-medium text-[24px] leading-[150%] text-[#5B6477] mb-8 group-hover:text-white'>EX VAT</h3>
                            <p className='font-medium text-[24px] leading-[150%] text-[#0B75FF] border border-[#0B75FF] py-4 px-8 rounded-[12px] group-hover:text-white group-hover:bg-[#02B71F]'>Minimum 4 clients</p>
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    )
}

export default Package