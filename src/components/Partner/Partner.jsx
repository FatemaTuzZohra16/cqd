import React from 'react'
import img1 from '../../assets/img1.png'
import img2 from '../../assets/img2.png'
import img3 from '../../assets/img3.png'
import img4 from '../../assets/img4.png'
import img5 from '../../assets/img5.png'
import img6 from '../../assets/img6.png'
import img7 from '../../assets/img7.png'
import img8 from '../../assets/img8.png'

const Partner = () => {
  return (
    <div className='text-center py-[80px]'>
       <h1 className='font-semibold text-[28px] leading-[120%]'>Our trusted partner</h1>
       <div className='flex flex-wrap justify-center items-center mt-10'>
        <img src={img1} alt=""  className='mb-6 md:mb-0'/>
        <img src={img2} alt=""  className='mb-6 md:mb-0'/>
        <img src={img3} alt=""  className='mb-6 md:mb-0'/>
        <img src={img4} alt=""  className='mb-6 md:mb-0'/>
        <img src={img5} alt=""  className='mb-6 md:mb-0'/>
        <img src={img6} alt=""  className='mb-6 md:mb-0'/>
        <img src={img7} alt=""  className='mb-6 md:mb-0'/>
        <img src={img8} alt="" />
       </div>
    </div>
  )
}

export default Partner