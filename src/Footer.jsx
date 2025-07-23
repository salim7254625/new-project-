import React from 'react'
import Container from './compunents/Container'
import Logod from './assets/logo.png'
import { CgMail } from 'react-icons/cg'
import { FiPhoneCall } from 'react-icons/fi'
import { FaLocationDot } from 'react-icons/fa6'
import { FaFacebook, FaInstagramSquare, FaLinkedin, FaTwitter } from 'react-icons/fa'
const Footer = () => {
    return (
        <>
            <section className='bg-[#1F1F1F]'>
                <Container>
                    <div className='lg:flex lg:py-30'>
                        <div className='lg:w-[30%] lg:pt-0 pt-5 px-6 lg:px-5 lg:pr-45'>
                            <div>
                                <div ><img className='w-full' src={Logod} alt="" /></div>
                            </div>
                            <div className='flex items-center text-[#FFFFFF] lg:mt-15 mt-4'>
                                <div>
                                    <CgMail />
                                </div>
                                <div className='ml-4'><p>mail@yourcompany.com</p></div>
                            </div>
                            <div className='flex items-center text-[#FFFFFF] mt-4'>
                                <div>
                                    <FiPhoneCall />
                                </div>
                                <div className='ml-4'><p>+896 120 5889 (Toll free)</p></div>
                            </div>
                            <div className='flex items-center text-[#FFFFFF] mt-4'>
                                <div>
                                    <FaLocationDot />
                                </div>
                                <div className='ml-4'><p>101 Baker Street, New York, USA, 12345</p></div>
                            </div>
                            <div className='flex items-center justify-start gap-4 lg:mt-15 mt-5 '>
                                <div className='text-[#FFFFFF] font-pop font-semibold  bg-[#F40404] py-4 px-4 border-2 border- rounded-4xl border-[#1F1F1F]'><FaFacebook className=' ' />
                                </div>
                                <div className='text-[#FFFFFF] font-pop font-semibold  bg-[#F40404] py-4 px-4 border-2 border- rounded-4xl border-[#1F1F1F]'><FaTwitter className=' ' />
                                </div>
                                <div className=' text-[#FFFFFF]  font-pop font-semibold  bg-[#F40404] py-4 px-4 border-2 border- rounded-4xl border-[#1F1F1F]'><FaLinkedin className=' ' />
                                </div>
                                <div className=' text-[#FFFFFF] font-pop font-semibold bg-[#F40404] py-4 px-4 border-2 border- rounded-4xl border-[#1F1F1F]'><FaInstagramSquare className=' ' />
                                </div>

                            </div>
                        </div>


                        <div className='lg:w-[20%] w-[100%] text-center lg:text-start text-[#FFFF] mt-8'>
                            <h2>Company</h2>
                            <p className='lg:pt-6 pt-2'>Home</p>
                            <p className='lg:pt-6 pt-2'>About</p>
                            <p className='lg:pt-6 pt-2'>Services</p>
                            <p className='lg:pt-6 pt-2'>Gallery</p>
                        </div>
                        <div className='lg:w-[25%] w-[100%] text-center lg:text-start text-[#FFFF] mt-8  pt-5 lg:pt-0'>
                            <h2>Others</h2>
                            <a className='block lg:pt-6 pt-2' href="#">Blog</a>
                            <a className='block lg:pt-6 pt-2' href="#">Contact</a>
                            <a className='block lg:pt-6 pt-2' href="#">Terms & Conditions</a>
                            <a className='block lg:pt-6 pt-2' href="#">Privacy Policy</a>
                        </div>

                        <div className='lg:w-[25%] w-[100%]   '>
                            <div className='text-center lg:text-start lg:mt-8 mt-10'><h2 className='text-[#FFFF] font-bold text-[16px]'>Certificate</h2></div>
                            <div className='flex lg:justify-start justify-center lg:mt-10 mt-4 pb-5 '>
                                <div className='bg-[#FFFF] py-4 px-4'>
                                    <h2>ISO 88</h2>
                                    
                                </div>
                                <div className='bg-[#FFFF] py-4 px-4 ml-6'>
                                    <h2>LiquidGreen</h2>
                                </div>
                            </div>
                        </div>
                    </div>
                </Container>

            </section>
            <section className='bg-[#282828] '>
                <Container>
                    <div className='py-15' ><h2 className='text-[#6C6C6C] text-16px '>© Copyright 2022 by AltDesain Studio – All right reserved.</h2></div>

                </Container>

            </section>

        </>
    )
}

export default Footer