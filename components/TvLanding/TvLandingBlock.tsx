import Link from "next/link";
import { Weather, Clock } from "./WeatherTimeBlock";
import { drupal } from "@/lib/drupal"
import { TextSlider, AdSlider } from "./TvSliders";
import YouTubePlaylistPlayer from "./YouTubePlaylistPlayer";

export const TvLandingBlock = async ({ useVw }: {
    useVw: boolean
}) => {

    const TvLandingFields = await drupal.getResourceByPath("/tv", {
        params: {
            include: "field_ad_slider,field_text_info_slider,field_view_ref"
        }
    })
    const { field_ad_slider, field_text_info_slider, field_youtube_video_link } = TvLandingFields;
    const textSliderMeta = field_text_info_slider.resourceIdObjMeta
    const adSliderMeta = field_ad_slider.resourceIdObjMeta;
    const textSlideFields = await drupal.getView(`${textSliderMeta.drupal_internal__target_id}--${textSliderMeta.display_id}`)
    const tvAdvertisementFields = await drupal.getView(`${adSliderMeta.drupal_internal__target_id}--${adSliderMeta.display_id}`, {
        params: {
            include: "field_ad_image"
        }
    })

    const textSlider = textSlideFields.results;
    const adSlider = tvAdvertisementFields.results


    return (
        <div className='m-auto flex flex-row gap-[1.667vw]'>
            <div className='flex flex-col max-w-[72.5vw] gap-[1.563vw]'>
                <div className='w-full tv__blockBg_youtube max-h-[40.781vw] p-[1.208vw]' id='player'>

                    <div className='w-[70.052vw] h-[38.333vw] relative'>
                        <h2 className="absolute z-10 opacity-50 bottom-[20px] text-white">TESTING</h2>
                        <YouTubePlaylistPlayer playlistId='PLFBc1ES_84pz0tBszEbgPyu4T8dchLt51' />
                    </div>

                </div>
                <div className='w-full flex flex-col text-white tv__blockBg h-[9.698vw] gap-[0.75vw] p-[1.667vw]'>
                    <TextSlider data={textSlider} useVw={useVw} />
                </div>
            </div>
            <div className='flex flex-col gap-[0.521vw] max-w-[21.563vw]'>
                {/* <Link href='/'> */}
                    {/* https://scoop.expm.albernihosting.ca/sites/default/files/theScoop_logo.svg */}
                    <img alt='logo' className='w-full h-[9.531vw] px-[0.556vw] py-[1.111vw]' src='https://scoop.expm.albernihosting.ca/sites/default/files/theScoop_logo.svg' />
                {/* </Link> */}
                <div className='flex flex-col w-full h-[41.995vw] max-h-screen pt-[1.667vw] pl-[1.667vw] pr-[1.667vw] tv__blockBg'>
                    <div className='w-full h-[32.292vw] overflow-hidden'>
                        {/* <img alt='ad' className='w-full h-full' src='images/sponsor.png' /> */}
                        <AdSlider className='w-full h-full' data={adSlider} />
                    </div>
                    <div className='flex flex-row m-auto py-[1.667vw] gap-[1.217vw]'>
                        <Weather useVw={useVw} />
                        <Clock useVw={useVw} />
                    </div>
                </div>
            </div>
        </div>

    );
}