import {Link} from "react-router"

export default function Header(){

    return(
        <>

        <header className="bg-[#FF5200] font-serif  ">
        <div className=" flex justify-between container max-w-[80%] mx-auto py-8" >
            <img className="w-40 h-12" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/static-assets/images/swiggy_logo_white.png"/>
            <div className=" text-white text-md font-bold flex gap-14 items-center">
                <a target="_blank" href="https://www.swiggy.com/corporate/">Swiggy Coprorate</a>
                <a target="_blank" href="https://partner.swiggy.com/login#/swiggy">Partner with us</a>
                <a target="_blank" href="" className="px-4 py-3 border border-white rounded-2xl">Get the App</a>
                <a target="_blank" href="" className="px-4 py-3 bg-black rounded-2xl">Sign in</a>
            </div>
        </div>

        <div className=" pt-16 pb-8 relative">
            <img className="w-62 h-110 absolute top-0 left-0 " src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png"/>
            <img className="w-62 h-110 absolute top-0 right-0 " src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png"/>

            <div className="text-white font-bold max-w-[60%] text-5xl  container mx-auto text-center">
                Order food & groceries.Discover best restaurants.Swiggy it!
            </div>
            
            <div className="max-w-[70%] container mx-auto flex gap-5 justify-center pt-5">
                <input className="w-[35%] h-13 bg-white rounded-2xl pl-6" placeholder="Delhi,India"/>
                <input className="w-[55%] h-13 bg-white rounded-2xl pl-6" placeholder="Search for restaurants,items or more"/>
            </div>
        </div>

        <div className="flex justify-center">
            <Link to="/restaurant"><img className="w-90 h-85" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/ec86a309-9b06-48e2-9adc-35753f06bc0a_Food3BU.png"/></Link>
            <a href="https://www.swiggy.com/dineout"><img className="w-90 h-85" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b5c57bbf-df54-4dad-95d1-62e3a7a8424d_IM3BU.png"/></a>
            <a href="https://www.swiggy.com/instamart?entryId=1234&entryName=mainTileEntry4&v=1"><img className="w-90 h-85" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b6d9b7ab-91c7-4f72-9bf2-fcd4ceec3537_DO3BU.png"/></a>
        </div>
        </header>
        </>
    )
}