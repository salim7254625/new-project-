import React from 'react'
import Container from './compunents/Container'
import Loremimgg1 from './assets/Group1.png'
import Loremimgg2 from './assets/Group2.png'
import Loremimgg3 from './assets/Group3.png'

const Loremimg = () => {
    return (
        <>
            <section className='bg-[#F0F0F0] lg:py-30'>
                <Container>
                    <div className='lg:flex '>
                        <div className='lg:w-[33%] lg:ml-6 lg:mr-6 mb-3'> <img className='w-full' src={Loremimgg1} alt="" /> </div>
                        <div className='lg:w-[33%] lg:ml-6 lg:mr-6 mb-3'> <img className='w-full' src={Loremimgg2} alt="" /> </div>
                        <div className='lg:w-[33%] lg:ml-6 lg:mr-6 mb-3'> <img className='w-full' src={Loremimgg3} alt="" /> </div>
                    </div>
                </Container>
            </section>

        </>
    )
}

export default Loremimg