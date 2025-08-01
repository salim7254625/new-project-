import React from 'react'
import Container from './Container'
const Company = () => {
  return (
    <>
    <section className='bg-[#F0F0F0] m lg:mt-0'>
      <Container>
        <div className='lg:flex lg:justify-center lg:pt-25 lg:pb-25  '>
          <div className='bg-[#F40404]  lg:h-[361px] lg:w-[413px] flex justify-center items-center '>
            <h2 className='justify-center font-bold text-[36px] text-[#FFFFFF] px-18'>Learn more about our company</h2>
          </div>
          <div className={`bg-[url(../public/imgc.png)] lg:w-[726px] min-h-[361px] lg:mt-0 mt-5 bg-amber-100 z-[1]`}>
            <div className='lg:flex flex justify-center  lg:justify-center min-h-[361px] items-center'>
              <button className='z-[2] bg-[#FFFFFF] py-5 px-10 font-semibold text[16px] text-[#F40404]'>Learn More</button>
            </div>
          </div>
        </div>
      </Container>
      </section>
    </>
  )
}

export default Company