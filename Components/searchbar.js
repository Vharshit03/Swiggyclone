import { useState,useEffect } from "react";
import {useParams} from "react-router";
import DishCard from "./dishCard";

export default function Searchbar(){

    const {id} = useParams();

    const [restData,SetrestData] = useState([]);
    const [food,Setfood] = useState("");


  const Extractcard = (arr) => {
  return arr.flatMap(obj => {
    if (obj?.card?.card?.itemCards)
      return obj.card.card.itemCards;

    if (obj?.card?.card?.categories) {
      return obj.card.card.categories.flatMap(e => e?.itemCards || []);
    }

    return [];
  });
};

    useEffect(()=>{
        
          async function fetchdata(){
        
            const proxyserver = "https://corsproxy.io/";
            const SwiggyApi = `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${id}&catalog_qa=undefined&submitAction=ENTER`;
            const response = await fetch(proxyserver+SwiggyApi);
            const data = await response.json();
            const tempdata = data?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards;
            const Filterdata = tempdata.filter((item)=> "title" in item?.card?.card);
            const allCards = Extractcard(Filterdata);

            //unique id store it in set

            const seen = new Set();
            const uniqueCards = allCards.filter((item)=>{
               const ID = item?.card?.info?.id;
               if(seen.has(ID)) return false;
               seen.add(ID);
               return true;
            })
          

            // ✅ case-insensitive filter
            const filterCards = uniqueCards.filter(item =>
              item?.card?.info?.name?.toLowerCase().includes(food.toLowerCase())
            )
    
            SetrestData(filterCards);
            }    
        
            if(food.length>1)
            {fetchdata();}
        
            },[food])

            console.log(restData);

    return(
 
        <div className="w-[50%] mx-auto mt-10">
            <input placeholder="Search for dishes" className="w-full h-8  rounded-2xl border-b-2 border-gray-500 py-5 pl-5" onChange={(e)=> Setfood(e.target.value)}></input>
        <div className="mt-10">
           {
             restData.map(dish=> <DishCard key={dish?.card?.info?.id} data={dish?.card?.info}></DishCard> )
           }
        </div>
        </div>
    
    )
}