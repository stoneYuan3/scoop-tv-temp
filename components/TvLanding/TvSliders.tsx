'use client'
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from 'swiper/modules';
import "swiper/css";


export const TextSlider = ({ data }: {
    data: any,
}) => {
    return (
        <Swiper
            className="max-w-[67vw]"
            slidesPerView={'auto'}
            modules={[Autoplay]}
            autoplay={{
                delay: 10000,
                disableOnInteraction: false,
            }}
        >
            {
                data.map((value: any, i: number) => {
                    return (
                        <SwiperSlide key={i} className="flex flex-col">
                            <h5 className={`text-[1.563vw]`}>{value.info}</h5>
                            <div className={`tv__text_slider text-[1.042vw]`} dangerouslySetInnerHTML={{ __html: value.body.value }}></div>
                        </SwiperSlide>
                    )
                })
            }
        </Swiper>
    )
}

export const AdSlider = ({ data }: any) => {
    
    return (
        <Swiper
            slidesPerView={'auto'}
            className="h-full"
            modules={[Autoplay]}
            autoplay={{
                delay: 10000,
                disableOnInteraction: false,
            }}            
        >
            {
                data.map((value: any, i: number) => {
                    const imageLink = process.env.NEXT_PUBLIC_DRUPAL_BASE_URL + value.field_ad_image.uri.url;
                    return (
                        <SwiperSlide key={i} className="flex flex-col h-full">
                            <img src={imageLink} className="w-full h-full object-cover" />
                        </SwiperSlide>
                    )
                })
            }
        </Swiper>
    )
}
