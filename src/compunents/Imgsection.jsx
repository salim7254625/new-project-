import React from 'react'
import Container from './Container'
import Img0 from '../assets/img0.png'
import Img1 from '../assets/img1.png'
import Img2 from '../assets/img2.png'
import Img3 from '../assets/img3.png'
import Imgg0 from '../assets/imgg0.png'
import Imgg1 from '../assets/imgg1.png'
import Imgg2 from '../assets/imgg2.png'
const Imgsection = () => {
    return (<>
        <section>
            <Container>
                <div className='lg:flex  '>
                    <div className=' lg"w-[24%] w-[100%]  p-3'><img src={Img0} alt="" /></div>
                    <div className=' lg"w-[24%] w-[100%]  p-3'><img src={Img1} alt="" /></div>
                    <div className=' lg"w-[24%] w-[100%]  p-3'><img src={Img2} alt="" /></div>
                    <div className=' lg"w-[24%] w-[100%]  p-3'><img src={Img3} alt="" /></div>
                </div>
            </Container>
        </section>
        <section>
            <Container>
                <div className='lg:flex flex-wrap lg:mt-4'>
                    <div className='lg:w-1/2 w-[100%] lg:text-start text-center lg:pt-25 pt-4 ' >
                    <h2 className='font-bold lg:text-[50px] text-[25px] font-pop  lg:pl-[40%] lg:pr-[15%]  text-black'>Our Services</h2>
                    <p className='lg:pl-[40%] lg:pr-[15%] py-3 font-pop'>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
                    </div>
                    <div className='lg:w-1/2  w-[100%]'><img src={Imgg0} alt="" /></div>
                </div>
                <div className='lg:flex flex-wrap'>
                    <div className='lg:w-1/2 w-[100%] mt-2 '><img src={Imgg1} alt="" /></div>
                    <div className='lg:w-1/2 w-[100%]  mt-2 mb-2'><img src={Imgg2} alt="" /></div>
                </div>
            </Container>
        </section>
        </>
    )
}

export default Imgsection