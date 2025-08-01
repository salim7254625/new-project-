import React from 'react'
import P1 from './assets/p1.jpg'
import P2 from './assets/p2.jpg'
import P3 from './assets/p3.jpg'
import P4 from './assets/p4.jpg'
import P5 from './assets/p5.jpg'
import P6 from './assets/p6.jpg'
import P7 from './assets/p7.jpg'
import P8 from './assets/p8.jpg'
import Container from './compunents/Container'
import Slider from 'react-slick'
import { FaArrowAltCircleLeft, FaArrowAltCircleRight } from 'react-icons/fa'

function SampleNextArrow(props) {
    const { style, onClick } = props;
    return (
        <div className='lg:w-[150px] w-[50px] lg:h-[150px] h-[50px] border-none rounded-full flex justify-center items-center bg-amber-800 absolute top-[50%] translate-y-[-50%] right-0 z-[1]' onClick={onClick}
        >
            <FaArrowAltCircleRight className='lg:w-[80px] w-[30px] lg:h-[80px] h-[30px]' />
        </div>
    );
}

function SamplePrevArrow(props) {
    const { style, onClick } = props;
    return (
        <div className='lg:w-[150px] w-[50px] lg:h-[150px] h-[50px]  border-none rounded-full flex justify-center items-center bg-amber-800 absolute top-[50%] translate-y-[-50%] left-0 z-[1]' onClick={onClick}>
            <FaArrowAltCircleLeft className='lg:w-[80px] w-[30px] lg:h-[80px] h-[30px]' />
        </div>
    );
}


const SliderScoll = () => {
    var settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 2,
        slidesToScroll: 1,
         nextArrow: <SampleNextArrow />,
        prevArrow: <SamplePrevArrow />,

    };

    return (
        <>
            <section className='bg-amber-500 py-5'>
                <Container >

                    <Slider {...settings} >


                        <div className=' lg:w-[400px] lg:h-[400px] '>
                            <div><img className='w-full lg:h-[400px] h-[200px]' src={P1} alt="" /></div>
                        </div>
                        <div className=' lg:w-[400px] lg:h-[400px]'>
                            <div><img className='w-full lg:h-[400px] h-[200px]' src={P2} alt="" /></div>
                        </div>
                        <div className=' lg:w-[400px] lg:h-[400px]'>
                            <div><img className='w-full lg:h-[400px] h-[200px]' src={P3} alt="" /></div>
                        </div>
                        <div className='lg:w-[400px] lg:h-[400px]'>
                            <div><img className='w-full lg:h-[400px] h-[200px]' src={P4} alt="" /></div>
                        </div>
                        <div className=' lg:w-[400px] lg:h-[400px]'>
                            <div><img className='w-full lg:h-[400px] h-[200px]' src={P5} alt="" /></div>
                        </div>
                        <div className='lg:w-[400px] lg:h-[400px]'>
                            <div><img className='w-full lg:h-[400px] h-[200px]' src={P6} alt="" /></div>
                        </div>
                        <div className=' lg:w-[400px] lg:h-[400px]'>
                            <div><img className='w-full lg:h-[400px] h-[200px]' src={P7} alt="" /></div>
                        </div>
                        <div className='lg:w-[400px] lg:h-[400px]'>
                            <div><img className='w-full lg:h-[400px] h-[200px]' src={P8} alt="" /></div>
                        </div>
                    </Slider>
                </Container>
            </section>
        </>
    )
}

export default SliderScoll