import React from 'react'
import Container from '../Layout/Container'
import advance1 from '../../assets/advance1.png'
import advance2 from '../../assets/advance2.png'
import advance3 from '../../assets/advance3.png'
import advance4 from '../../assets/advance4.png'

const Advantage = () => {
    return (
        <div className='pt-[120px] pb-[108px] bg-[#F2FAFF] text-center'>
            <Container>
                <div>
                    <h5 className='font-medium text-[18px] leading-[130%] text-[#02B71F]'>CQD Advantage </h5>
                    <h2 className='font-semibold text-[38px] md:text-[48px] leading-[130%] text-[#0F2A5C] mt-4'>The CQD Advantage</h2>
                </div>
                <div className='mt-[118px]'>
                    <div className='md:flex gap-10 mb-[102px]'>
                        <div className='md:w-[50%] relative bg-white pt-[120px] px-6 pb-6 rounded-[12px] mb-17 md:mb-0'>
                            <div className='absolute left-1/2 bottom-full -translate-x-1/2 translate-y-1/2'>
                                <img src={advance1} alt="" />
                            </div>
                            <h3 className='font-semibold text-[24px] leading-[150%] text-[#0F2A5C] mb-4'>Revolutionizing the Industry</h3>
                            <p className='text-base leading-[130%] text-[#5B6477]'>CQD’s subscription-sharing model offers an
                                innovative, cost-effective
                                solution for businesses
                                seeking high-quality
                                cleaning services.</p>
                        </div>
                        <div className='md:w-[50%] relative bg-white pt-[120px] px-6 pb-6 rounded-[12px]'>
                            <div className='absolute left-1/2 bottom-full -translate-x-1/2 translate-y-1/2'>
                                <img src={advance2} alt="" />
                            </div>
                            <h3 className='font-semibold text-[24px] leading-[150%] text-[#0F2A5C] mb-4'>Affordability &
                                Flexibility</h3>
                            <p className='text-base leading-[130%] text-[#5B6477]'>With customizable
                                packages and the ability to
                                share subscriptions,
                                businesses can enjoy
                                cleaning services that fit
                                their budget and specific
                                needs.</p>
                        </div>
                    </div>
                    <div className='md:flex gap-10'>
                        <div className='md:w-[50%] relative bg-white pt-[120px] px-6 pb-6 rounded-[12px] mb-17 md:mb-0'>
                            <div className='absolute left-1/2 bottom-full -translate-x-1/2 translate-y-1/2'>
                                <img src={advance3} alt="" />
                            </div>
                            <h3 className='font-semibold text-[24px] leading-[150%] text-[#0F2A5C] mb-4'>Privacy &Efficiency</h3>
                            <p className='text-base leading-[130%] text-[#5B6477]'>The platform ensures
                                client privacy while
                                streamlining the process
                                for quick and efficient
                                service coordination.</p>
                        </div>
                        <div className='md:w-[50%] relative bg-white pt-[120px] px-6 pb-6 rounded-[12px]'>
                            <div className='absolute left-1/2 bottom-full -translate-x-1/2 translate-y-1/2'>
                                <img src={advance4} alt="" />
                            </div>
                            <h3 className='font-semibold text-[24px] leading-[150%] text-[#0F2A5C] mb-4'>Commitment to Quality</h3>
                            <p className='text-base leading-[130%] text-[#5B6477]'>CQD is dedicated to
                                delivering exceptional
                                service through a team of
                                fully trained professionals,
                                ensuring a consistent and
                                reliable experience for all
                                clients.
                            </p>
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    )
}

export default Advantage