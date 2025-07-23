import React from 'react'
import Container from './Container'
import Inocs from '../assets/icons.svg'
import Inocs0 from '../assets/icons.png'
import Inocs1 from '../assets/icons1.png'
import Inocs2 from '../assets/icons2.png'

const BioSool = () => {
    return (
        <>
            <section className='py-20'>
                <Container>
                    <div className='lg:flex lg:justify-between  lg:mt-8 mt-0 lg:mb-8 '>
                        <div className='lg:w-[24%] flex items-center justify-center '>
                            <div><img src={Inocs1} alt="" /></div>
                            <div><h2 className='text-[36px]'>PETROMAX</h2></div>
                        </div>
                        <div className='lg:w-[24%] flex items-center justify-center  py-5'>
                            <div><img src={Inocs} alt="" /></div>
                            <div><h2 className='text-[36px] '>Thevron</h2></div>
                        </div>
                        <div className='lg:w-[24%] flex items-center justify-center  py-5'>
                            <div><img src={Inocs2} alt="" /></div>
                            <div><h2 className='text-[36px]'>BARCOO</h2></div>
                        </div>
                        <div className='lg:w-[24%] flex items-center justify-center py-5'>
                            <div><img src={Inocs0} alt="" /></div>
                            <div><h2 className='text-[36px]'>BioSool</h2></div>
                        </div>
                    </div>
                </Container>
            </section>
        </>

    )
}

export default BioSool
