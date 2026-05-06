import React from 'react'
import Container from '../Layout/Container'
import comm1 from '../../assets/comm1.png'
import comm2 from '../../assets/comm2.png'
import comm3 from '../../assets/comm3.png'
import comm4 from '../../assets/comm4.png'

const Commercial = () => {
    const CommercialData = [
        {
        img: comm1,
        title:`Redefining the Industry`,
        para: `Flexible subscription-sharing model.`
    },
    {
        img: comm2,
        title:`Redefining the Industry`,
        para: `Flexible subscription-sharing model.`
    },
     {
        img: comm3,
        title:`Redefining the Industry`,
        para: `Flexible subscription-sharing model.`
    },
     {
        img: comm4,
        title:`Redefining the Industry`,
        para: `Flexible subscription-sharing model.`
    },
]
  return (
    <div className='bg-[linear-gradient(181deg,rgba(34,193,195,1)_-16%,rgba(219,241,255,1)_-64%)] pt-[120px] pb-[100px] md:pb-[227px]'>
        <Container>
            <div className='text-center'>
                <h5 className='font-medium text-[18px] leading-[150%] text-[#0459E5]'>Introducing a New Way </h5>
                <h2 className='font-semibold text-[38px] md:text-[48px] leading-[130%] mt-4 mb-[48px] text-[#0F2A5C]'>To Access Commercial <br/> Cleaning Services
</h2>
            <div className='flex flex-wrap md:flex-row gap-5'>
                {CommercialData.map((item, index)=>(
                    <div  key={index} className='p-3 rounded-[12px] bg-white'>
                        <img src={item.img} alt=""  className='mb-6'/>
                        <h2 className='font-semibold text-5 leading-[150%] text-[#0F2A5C] text-start border-t border-dashed border-[#C1C4CC] pt-6 pb-2'>{item.title}</h2>
                        <p className='text-base leading-[150%] text-start'>{item.para}</p>
                    </div>
                ))}
            </div>
            </div>
        </Container>
    </div>
  )
}

export default Commercial