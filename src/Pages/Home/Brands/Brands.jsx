import React from 'react';
import 'swiper/css';
import { Swiper, SwiperSlide } from 'swiper/react';
import amazon from '../../../assets/brands/amazon.png'
import casio from '../../../assets/brands/casio.png'
import moonstar from '../../../assets/brands/moonstar.png'
import randstad from '../../../assets/brands/randstad.png'
import starpeople from '../../../assets/brands/start_people.png'
import { Autoplay } from 'swiper/modules';

const Brands = () => {
    return (
        <Swiper 
            loop={true}
            slidesPerView={4}
            centeredSlides={true}
            spaceBetween={30}
            grabCursor={true}
            
            autoplay = {{
                delay : 500,
                disableOnInteraction: false
            }}
            modules={[Autoplay]}
        >
            <SwiperSlide><img src={amazon} alt="amazon" /></SwiperSlide>
            <SwiperSlide><img src={casio} alt="casio" /></SwiperSlide>
            <SwiperSlide><img src={moonstar} alt="moonstar" /></SwiperSlide>
            <SwiperSlide><img src={randstad} alt="amazon" /></SwiperSlide>
            <SwiperSlide><img src={starpeople} alt="amazon" /></SwiperSlide>
           
            

        </Swiper>

    );
};

export default Brands;