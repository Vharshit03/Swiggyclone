import { useState } from "react"
import { useDispatch, useSelector } from "react-redux";
import {AddItems,IncrementItems,DecrementItems,AddrestData,EmptyItems} from "../utils/Store/cartslice"


export default function DishCard({data}){

    const items = useSelector((state)=> state.CartSlice.items)
    const element = items.find((val)=> val.id==data.id)

    const count = (element)? element?.quantity:0;

    const Dispatch = useDispatch();


    function ItemsAdd(){
        Dispatch(AddItems(data))
    }

    function IncItems(){
        Dispatch(IncrementItems(data))
    }

    function DecItems(){
        Dispatch(DecrementItems(data))
    }


    return(
        <div className="relative flex justify-between pt-6 pb-8 border-0 border-b border-gray-300">
            <div className="max-w-[80%]">
             <div className="font-bold text-base text-[#02060CbF]">{data?.name}</div>
             <p className="font-semibold">{"₹"+ (data?.finalPrice? data?.finalPrice/100: data?.price/100)}</p>
             {data?.ratings?.aggregatedRating?.rating?<div className="flex items-center mt-2">
                <svg
                 className="w-3 h-3 text-green-700 fill-current mr-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.782 1.4 8.174L12 18.896l-7.334 3.87 1.4-8.174L.132 9.21l8.2-1.192z" />
               </svg>
               <span className="text-xs font-bold ">{data?.ratings?.aggregatedRating?.rating}</span>
               <span className="text-xs font-bold text-gray-500"> {"("+data?.ratings?.aggregatedRating?.ratingCountV2 + ")"}</span>
             </div>:<div></div>}
             <div className="mt-3 w-[92%] text-base text-gray-500 font-semibold">{data?.description}</div>
            </div>
            <div className="max-w-[20%] relative">
            <img className="w-44 h-36 rounded-xl object-cover z-5" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+data?.imageId}/>
            {(count===0)?<button className=" text-base font-bold absolute left-4 top-30 z-10 bg-white text-green-700 rounded-xl px-10 shadow-xl shadow-gray-300 py-2 hover:bg-gray-300" onClick={ItemsAdd}>ADD</button>:<div className=" flex gap-5 text-xl text-green-600 rounded-xl px-5 py-1.5 font-bold bg-white absolute left-4 top-30 z-10 shadow-xl">
            <button className="text-xl font-bold" onClick={DecItems}>-</button>
             <span>{count}</span>
             <button className="text-xl" onClick={IncItems}>+</button>
             </div>}
            </div>
        </div>
    )
}