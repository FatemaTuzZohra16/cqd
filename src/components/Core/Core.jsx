import React from 'react'
import core from '../../assets/core.png'
import core1 from '../../assets/core1.png'
import core2 from '../../assets/core2.png'
import core3 from '../../assets/core3.png'
import core4 from '../../assets/core4.png'
import core5 from '../../assets/core5.png'
import Container from '../Layout/Container'

const Core = () => {
    const CoreData = [
        {
            img: core1,
            title: 'Anonymous Identities',
            para: 'Clients remain anonymous when expressing interest in sharing a package.'
        },
        {
            img: core2,
            title: 'Discreet Notifications',
            para: 'Both clients and CQD sales members are notified without revealing identities.'
        },
        {
            img: core3,
            title: 'Efficient Coordination ',
            para: 'Enables smooth and quick arrangements for quotes and meetings.'
        },
        {
            img: core4,
            title: 'Privacy Focused ',
            para: 'Protects client details while ensuring a seamless experience.'
        },
        {
            img: core5,
            title: 'Simplified Process',
            para: 'Streamlines the entire coordination from interest to meeting'
        },
    ]
    return (
        <div className='py-[70px] md:py-[120px] bg-[#F2FAFF]'>
            <Container>
                <div className='md:flex gap-[61px] items-center'>
                    <div className='left md:w-[50%]'>
                        <h6 className='font-medium text-[#02B71F] text-[18px] leading-[150%]'>Privacy Core</h6>
                        <h2 className='font-semibold text-[38px] md:text-[48px] leading-[130%] pt-4 pb-[48px] text-[#0F2A5C]'>A Seamless Experience
                            with Privacy at Its Core</h2>
                        <div>
                            {CoreData.map((item) => (
                                <div className='py-[17px] px-6 bg-[#EDF8FF] rounded-[12px] mb-4 md:flex'>
                                    <div className='flex'>
                                        <img src={item.img} alt="" />
                                        <div className='pl-4'>
                                            <h2 className='font-semibold text-[20px] leading-[150%] text-[#0F2A5C] mb-2'>{item.title}</h2>
                                            <p className='text-base leading-[150%]'>{item.para}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="right md:w-[50%]">
                        <img src={core} alt=""  />
                    </div>
                </div>
            </Container>
        </div>
    )
}

export default Core