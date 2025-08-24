import {Link} from "react-router"

export default  function Restcard({restdata}){

    return(
    
    <Link to={"/city/delhi/" + restdata.info.id} className="flex-none">
    <div className=" font-normal  max-w-[280px] transition transform duration-200 hover:scale-94">

        <div className="relative">
            <img  className="w-70 h-45 rounded-3xl z-10 object-cover" src={"https://media-assets.swiggy.com/swiggy/image/upload/" + restdata.info.cloudinaryImageId}></img>
            <div className="flex gap-1 absolute left-3 bottom-2">
                <span className=" text-xl font-extrabold text-white z-30 ">{restdata?.info?.aggregatedDiscountInfoV3?.header}</span>
                <span className=" text-xl font-extrabold text-white z-30 ">{restdata?.info?.aggregatedDiscountInfoV3?.subHeader}</span>
            </div>
            <div className="h-1/2 bg-gradient-to-t w-full from-black/95 to-transparent rounded-b-2xl absolute left-0 bottom-0 z-20"></div>
        </div>

        <div className=" text-[#02060CEB] w-[90%] mx-auto mt-2 ">
            <div className="text-lg font-bold h-7 overflow-hidden">{restdata?.info?.name}</div>
            <div className="flex gap-2 items-center">
               <svg
                 className="w-5 h-5 text-white fill-current border rounded-[50%] p-1 bg-green-800" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.782 1.4 8.174L12 18.896l-7.334 3.87 1.4-8.174L.132 9.21l8.2-1.192z" />
               </svg>
              <span className="text-md">{restdata?.info?.avgRating}</span>
               <div className="text-md font-semibold">{restdata?.info?.sla?.slaString}</div>
            </div>
            <div className="text-md text-gray-700 overflow-hidden h-5">{restdata?.info?.cuisines.join(", ")}</div>
            <div className="text-md mt-1 text-gray-700">{restdata?.info?.areaName}</div>
        </div>
    </div>
    </Link>

    )
}