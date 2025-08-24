import { useEffect, useState } from "react"
import Restcard from "./RestCard";
import Shimmer from "./Shimmer";
import { useSelector,useDispatch } from "react-redux";
import { AddItems,IncrementItems,DecrementItems,AddrestData,AddmenuItems,Emptymenu} from "../utils/Store/cartslice";


export default function Restaurant(){
     
    const [restdata,Setrestdata]= useState([])
     const Dispatch = useDispatch();

    const dispdata = useSelector((state)=> state.CartSlice.restdata);

    
       
    useEffect(()=>{
    async function fetchdata(){

        const proxyserver = "https://corsproxy.io/";
        const SwiggyApi = "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.7040592&lng=77.10249019999999&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING";
        const response = await fetch(proxyserver+SwiggyApi);
        const data = await response.json();
        const items = data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle.restaurants;
        Dispatch(AddrestData(items))
        Setrestdata(items);
    }

    if(dispdata?.length==0)
    fetchdata();
    else
     Setrestdata(dispdata);

    Dispatch(Emptymenu());

},[])



    



    if(restdata?.length==0)
        return <Shimmer></Shimmer>


    return(
        <div className="flex flex-wrap w-[80%] mx-auto  gap-4 mt-10">
        {
          restdata?.map((rest)=> <Restcard key={rest?.info?.id} restdata={rest}></Restcard>)
        }
        </div>
    )
}