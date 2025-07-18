import React, { useState } from 'react'
import Container from './Container'
import Logo from '../assets/logo.png'
import { FaBars } from 'react-icons/fa'
import { RxCross2 } from 'react-icons/rx'

const Nabbar = () => {
  let [menu, setMenu] =useState(false)
  let handeleMenu =()=>{
    setMenu(!menu)
  }
  return (
    <nav className=' bg-navColor lg:py-7 py-3 '>
      <Container>
        <div className='flex justify-between items-center  '>
          <div className=' '>
            <img src={Logo} alt="" />
          </div>

          <div className=''>
            <ul className={`lg:flex gap-6 items-center text-center lg:static duration-300 ease-in-out z-[2] ${menu==true ? "bg-[green] absolute left-0 top-[205px] w-full" : " absolute left-[-475px] top-[209px] w-full" }`}>
              <li className='font-pop font-semibold text-white '><a href="#">Home</a></li>
              <li className='font-pop font-semibold text-white '><a href="#">About</a></li>
              <li className='font-pop font-semibold text-white '><a href="#">Services</a></li>
              <li className='font-pop font-semibold text-white '><a href="#">Gallery</a></li>
              <li className='font-pop font-semibold text-white '><a href="#">Blog</a></li>
              <li className='font-pop font-semibold text-white text-16px border-2 border-[white] py-2 inline-block'><a href="#">CONTACT</a></li>
            </ul>
          </div>

          <div onClick={handeleMenu} className='lg:hidden '>
            {menu==true ? <RxCross2  className=' text-white'/> :  <FaBars className=' text-white'/> }
          
           

          </div>
        </div>

      </Container>
    </nav>
  )
}

export default Nabbar