import React from 'react'
import Container from '../Layout/Container'
import logo from '../../assets/logo.png'
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";
import { BsTwitterX } from "react-icons/bs";
import footer1 from '../../assets/footer1.png'
import footer2 from '../../assets/footer2.png'
import footer3 from '../../assets/footer3.png'
import footer4 from '../../assets/footer4.png'
import footer5 from '../../assets/footer5.png'
import footer6 from '../../assets/footer6.png'
import footer7 from '../../assets/footer7.png'
import footer8 from '../../assets/footer8.png'
import footer9 from '../../assets/footer9.png'
import footer10 from '../../assets/footer10.png'
import footer11 from '../../assets/footer11.png'
import footer12 from '../../assets/footer12.png'

const Footer = () => {
  return (
    <div className='bg-[#0F2A5C] pt-[80px] pb-[30px]'>
        <Container>
            <div className='md:flex justify-between'>
                <div className='max-w-[433px] mb-8 md:mb-0'>
                    <img src={logo} alt="" />
                    <p className='text-base leading-[150%] text-[#D6EEFF] mt-4'>At CQD, we stand by our commitment to deliver exceptional service without the constraints of contracts. Our professional, fully attired team and the steadfast belief that our performance is only as stellar as our most recent clean, assert our credentials as the optimal commercial cleaning ally for your enterprise.
</p>
                    <p className='text-base leading-[150%] text-[#D6EEFF] mt-2 mb-8'>Choose CQD, the epitome of service excellence in the realm of commercial cleaning, for a workspace that reflects your business's commitment to quality and hygiene..
</p>
                    <div className='flex gap-2'>
                        <div className='border border-[#D6EEFF] hover:border-[#02B71F] rounded-full p-2 hover:bg-[#02B71F]'>
                            <FaInstagram  size={32} className='text-white'/>
                        </div>
                        <div className='border border-[#D6EEFF] hover:border-[#02B71F] rounded-full p-2 hover:bg-[#02B71F]'>
                            <FaLinkedinIn  size={32} className='text-white'/>
                        </div>
                        <div className='border border-[#D6EEFF] hover:border-[#02B71F] rounded-full p-2 hover:bg-[#02B71F]'>
                            <BsTwitterX  size={32} className='text-white'/>
                        </div>
                        <div className='border border-[#D6EEFF] hover:border-[#02B71F] rounded-full p-2 hover:bg-[#02B71F]'>
                            <FaLinkedinIn  size={32} className='text-white'/>
                        </div>
                    </div>
                </div>
                <div className='max-w-[103px] mb-8 md:mb-0'>
                    <h2 className='font-semibold text-[20px] leading-[130%] mb-6 text-white'>Quick Link</h2>
                    <p className='text-base leading-[150%] text-[#D6EEFF] mb-3'>Home</p>
                    <p className='text-base leading-[150%] text-[#D6EEFF] mb-3'>About us</p>
                    <p className='text-base leading-[150%] text-[#D6EEFF] mb-3'>Pricing</p>
                    <p className='text-base leading-[150%] text-[#D6EEFF] mb-3'>Blog</p>
                    <p className='text-base leading-[150%] text-[#D6EEFF]'>Contact</p>
                </div>
                <div className='max-w-[399px] mb-8 md:mb-0'>
                    <h2 className='font-semibold text-[20px] leading-[130%] mb-6 text-white'>Commercial Cleaning Services</h2>
                    <p className='text-base leading-[150%] text-[#D6EEFF] mb-3'>CQC Cleaning Services</p>
                    <p className='text-base leading-[150%] text-[#D6EEFF] mb-3'>Industrial Sector & Factory Cleaning Services</p>
                    <p className='text-base leading-[150%] text-[#D6EEFF] mb-3'>Logistics and Warehouse Cleaning Services</p>
                    <p className='text-base leading-[150%] text-[#D6EEFF] mb-3'>Professional Commercial Office Cleaning Services</p>
                    <p className='text-base leading-[150%] text-[#D6EEFF]'>Serviced Office Cleaning Services</p>
                </div>
                <div className='max-w-[258px]'>
                    <h2 className='font-semibold text-[20px] leading-[130%] mb-6 text-white'>CQD Cleaning Services</h2>
                    <p className='text-base leading-[150%] text-[#D6EEFF] mb-3'>Mail : info@cqdcleaningservices.com</p>
                    <p className='text-base leading-[150%] text-[#D6EEFF] mb-3'>Call For Commercial Cleaning Enquiries : 0808 169 3141</p>
                    <p className='text-base leading-[150%] text-[#D6EEFF] mb-3'>Call job applications : 01494 911001</p>
                    <p className='text-base leading-[150%] text-[#D6EEFF] mb-3'>1 Aston Court, Kingsmead Business Park, High Wycombe, Buckinghamshire, HP11 1LA
</p>
                    <p className='text-[20px] font-semibold leading-[130%] mt-8 mb-6 text-white'>ISO & CHAS accreditation </p>
                    <div className='flex flex-wrap gap-[6px]'>
                        <img src={footer1} alt="" />
                        <img src={footer2} alt="" />
                        <img src={footer3} alt="" />
                        <img src={footer4} alt="" />
                        <img src={footer5} alt="" />
                        <img src={footer6} alt="" />
                        <img src={footer7} alt="" />
                        <img src={footer8} alt="" />
                        <img src={footer9} alt="" />
                        <img src={footer10} alt="" />
                        <img src={footer11} alt="" />
                        <img src={footer12} alt="" />
                    </div>
                </div>
            </div>
            <div className='mt-[60px] border-t border-[#C1C4CC] text-center'>
                <p className='text-[14px] leading-[150%] text-[#B7E2FF] mt-6'>2023 - CQD Cleaning Services, All rights reserved. Website Design and SEO by Smoking Rocket
View our Privacy Policy | <br/>VAT number 232988870 & company number 9888988</p>
            </div>
        </Container>
    </div>
  )
}

export default Footer