
import { TvLandingBlock } from "@/components/TvLanding/TvLandingBlock";


export default function TVLandingMuted() {

    return (
        <div className="flex flex-row p-[2.083vw] max-w-[100vw] tv__bg bg-center m-auto">
            <TvLandingBlock muted={true} />
        </div>
    );
}