'use client'
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";


export const TextSlider = ({ data, useVw }: {
    data: any,
    useVw: boolean
}) => {
    {/* <h3 className="text-[1.563vw]">Port Alberni’s Waterfront Revival Underway</h3> */ }
    {/* <p className="text-[1.042vw]">Lorem ipsum dolor sit amet consectetur. Vestibulum egestas enim convallis id imperdiet blandit. Pellentesque quis nulla mauris id. Aliquam sit turpis ullamcorper orci amet faucibus tempor. Aliquet sollicitudin ullamcorper mauris diam lorem sagittis tincidunt proin. Nibh aliquet amet sed arcu.</p> */ }
    return (
        <Swiper
            slidesPerView={'auto'}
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