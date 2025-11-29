import React, { use } from 'react';
import { Autoplay, EffectCoverflow, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import ReviewCard from './ReviewCard';

const Reviews = ({reviewsPromise}) => {
    const reviews = use(reviewsPromise)
    return (
        <div className='my-24'>
            <div className='text-center '>
                <h3 className='text-3xl font-bold mb-8'>Review</h3>
            </div>
            <Swiper
                loop={true}
                spaceBetween={30}
                effect={'coverflow'}
                grabCursor={true}
                centeredSlides={true}
                slidesPerView={3}
                coverflowEffect={{
                    rotate: 30,
                    stretch: '50%',
                    depth: 200,
                    modifier: 1,
                    scale: 0.75,
                    slideShadows: true,
                }}
                
                autoplay = {{
                    delay : 500,
                    disableOnInteraction: false
                }}
                pagination={true}
                modules={[Autoplay ,EffectCoverflow, Pagination]}
                className="mySwiper"
            >
                {
                    reviews.map(review =>
                    <SwiperSlide key={review.id}>
                        <ReviewCard review={review}></ReviewCard>
                    </SwiperSlide>)
                }
                
            </Swiper>
        </div>
    );
};

export default Reviews;