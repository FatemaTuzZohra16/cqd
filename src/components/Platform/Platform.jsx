import React from 'react'
import Container from '../Layout/Container'
import platform from '../../assets/platform.png'
import platform1 from '../../assets/platform1.png'
import platform2 from '../../assets/platform2.png'
import platform3 from '../../assets/platform3.png'
import platform4 from '../../assets/platform4.png'
import platform5 from '../../assets/platform5.png'

const Platform = () => {
    const platformData = [
        {
            img: platform1,
           title: 'Find Local Clients',
           para: 'Easily connect with nearby businesses to share subscriptions.'
        },
        {
            img: platform2,
           title: 'Matching Radius',
           para: 'The platform allows for a 10-mile radius to match clients.'
        },
        {
            img: platform3,
           title: 'Automatic Detection',
           para: 'The system detects interested clients and matches them.'
        },
        {
            img: platform4,
           title: 'Instant Notifications',
           para: 'Both clients and CQD sales team are notified automatically.'
        },
        {
            img: platform5,
           title: 'Streamlined Coordination',
           para: 'Ensures quick and efficient arrangement of meetings.'
        },
    ]
  return (
    <div className='py-[120px]'>
        <Container>
            <div className='md:flex gap-[61px]'>
                <div className="left">
                    <img src={platform} alt="" />
                </div>
                <div>
                    <h6 className='font-medium text-[#02B71F] text-[18px] leading-[150%] mt-10 md:mt-0'>How It Works</h6>
                    <h2 className='font-semibold text-[38px] md:text-[48px] leading-[130%] pt-4 pb-[48px] text-[#0F2A5C]'>The Interactive Platform</h2>
                    <div>
                        {platformData.map((item)=>(
                            <div className='py-[17px] px-6 bg-[#EDF8FF] rounded-[12px] mb-4 flex'>
                               <div className='flex'>
                                 <img src={item.img} alt="" />
                               <div className='pl-4'>
                                 <h2 className='font-semibold text-[16px] md:text-[20px] leading-[150%] text-[#0F2A5C] mb-2'>{item.title}</h2>
                                <p className='text-[13px] md:text-base leading-[150%]'>{item.para}</p>
                               </div>
                               </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </Container>
    </div>
  )
}

export default Platform