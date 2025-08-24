
export default function MenuHead({restData}){



    return(
        <div className=" font-normal mt-20 w-[50%] mx-auto ">
            <div className="text-3xl font-bold">{restData?.info?.name}</div>

            <div className=" shadow-2xl/40 rounded-3xl p-3 pb-5 pt-4" >
                <div className="flex gap-1.5 items-center text-md font-bold">
                     <svg
                     className="w-4 h-4 text-white fill-current border rounded-[50%] p-0.5 bg-green-800" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.782 1.4 8.174L12 18.896l-7.334 3.87 1.4-8.174L.132 9.21l8.2-1.192z" />
                     </svg>

                     <p>{restData?.info?.avgRatingString}</p>
                     <p>({restData?.info?.totalRatingsString})</p>
                     <p className="w-1 h-1 rounded-[50%] bg-gray-400"></p>
                     <p>{restData?.info?.costForTwoMessage}</p>

                </div>
                <div className="text-md font-bold text-orange-600 underline">{restData?.info?.cuisines.join(", ")}</div>
                <div>
                    <div className="flex gap-3">
                        <p className="text-md font-bold">Outlet</p>
                        <p className="text-md text-gray-600">{restData?.info?.areaName}</p>
                    </div>
                    <div className="font-bold" >{restData?.info?.sla?.minDeliveryTime+ "-"+restData?.info?.sla?.maxDeliveryTime+ " mins"}</div>
                </div>
            </div>
          </div>
    )
}