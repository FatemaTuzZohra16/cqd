import React from 'react'
import Container from '../Layout/Container'
import need1 from '../../assets/need1.png'
import need2 from '../../assets/need2.png'
import need3 from '../../assets/need3.png'

const Need = () => {
        const NeedData = [
            {
            img: need1,
            title:`Specialized Services`,
            para: `Choose services like hard floor and 
window cleaning based on your package.`
        },
        {
            img: need2,
            title:`Customizable Options`,
            para: `Each package offers tailored options to fit
unique business needs.`
        },
         {
            img: need3,
            title:`Flexible Choices`,
            para: `Select additional services to enhance your
cleaning experience.
`
        },
    ]
  return (
     <div className='bg-[linear-gradient(181deg,rgba(34,193,195,1)_-16%,rgba(219,241,255,1)_-64%)] pt-[120px] pb-[100px] md:pb-[227px]'>
        <Container>
            <div className='text-center'>
                <h5 className='font-medium text-[18px] leading-[150%] text-[#0459E5]'>Suit Every Need </h5>
                <h2 className='font-semibold text-[38px] md:text-[48px] leading-[130%] mt-4 mb-[48px] text-[#0F2A5C]'>Tailored Cleaning <br/>
Services to Suit Every Need
</h2>
            <div className='block md:flex justify-center gap-8'>
                {NeedData.map((item, index)=>(
                    <div  key={index} className='p-3 rounded-[12px] bg-white mb-6 md:mb-0'>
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

export default Need