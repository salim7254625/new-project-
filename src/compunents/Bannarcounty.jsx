import React from 'react'
import Container from './Container'

const Bannarcounty = () => {
    return (
        <section>
            <Container>
                <div  className='lg:flex lg:py-20 lg:items-center '>
                    <div className='lg:w-3/7 w-7/7 '>
                        <div className=''>
                            <h2 className='lg:text-[48px] text-[30px] lg:text-start text-center text-[#000000] font-pop lg:py-10 py-5 lg:pr-60 font-bold '>
                                The biggest
                                supplier on
                                the country
                            </h2>
                        </div>
                    </div>
                    <div className='lg:w-4/7 w-7/7'>
                    <div>
                        <p className='text-[#6C6C6C] text-[25px] font-pop lg:text-start text-center pb-5'>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution.</p>
                    </div>
                    </div>
                </div>

            </Container>
        </section>
    )
}

export default Bannarcounty