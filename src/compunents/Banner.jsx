import React from 'react'
import Container from './Container'
const Banner = () => {
    return (
        <>
            <section className={`bg-[url(../public/ban.png)] bg-no-repeat bg-center bg-cover lg:pt-[258px] pt-[100px] lg:text-start text-center lg:pb-[258px] pb-[100px] relative z-[1] after:absolute after:content-[''] after:h-full after:w-full  after:bg-[rgba(0,0,0,0.52)] after:left-0 after:top-0 after:z-[-1]`}>
                <Container>
                    <h2 className='text-white font-pop font-bold lg:text-[64px] text-[30px] lg:w-[842px]  '>We exist since 1975 on the oil and gas industry.</h2>
                    <div className='mt-4'>
                        <a href="##" className='bg-[#F40404] lg:px-[60px] px-[25px] lg:py-[20px] py-[10px] rounded-2xl text-white lg:justify-start'>LEARN MORE</a>
                    </div>
                </Container>
            </section>
        </>
    )
}
export default Banner