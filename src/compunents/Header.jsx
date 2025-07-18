import React from 'react'
import { CiMail } from 'react-icons/ci'
import { FaFacebook, FaInstagramSquare, FaLinkedin, FaTwitter } from 'react-icons/fa'
import { IoMdCall } from 'react-icons/io'
import Container from './Container'


const Header = () => {
  return (
    <>
    <div className="header bg-headColor">
      <Container>
      
        <div className='lg:flex items-center  p-6 '>
          <div className='w-full  lg:w-1/5 flex items-center lg:justify-start justify-center text-white'>
            <CiMail />
            <p className='pl-3 font-pop  text-white '>mail@yourcompany.com</p>
          </div>
          <div className='w-full lg:w-1/5 flex items-center justify-center py-3  text-white'>
            <IoMdCall />
            <p className='pl-3 font-pop  text-white'>+8961205889</p>
          </div>
          <div className=' w-full lg:w-3/5 flex gap-5 lg:justify-end justify-center  text-white'>

            <FaFacebook />
            <FaTwitter />
            <FaInstagramSquare />
            <FaLinkedin />
          </div>
        </div>
      </Container>
</div>
    </>
  )
}

export default Header