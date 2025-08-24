import { useState,useEffect} from "react";
import {useParams,Link} from "react-router"
import MenuHead from "./restHead";
import Menu from "./Menu";
import { useSelector,useDispatch } from "react-redux";
import { AddmenuItems } from "../utils/Store/cartslice";

export default function RestaurantMenu()
{
    const {id} = useParams();
    
    const [restData,SetrestData] = useState([]);

    const menudata = useSelector((state)=> state.CartSlice.menudata)
    const Dispatch = useDispatch();
    const [headData,SetheadData] = useState(null);
    const [isSelect,SetSelect]= useState("");
    const [Search,SetSearch]= useState(false);


     useEffect(()=>{
    
        async function fetchdata(){
    
            const proxyserver = "https://corsproxy.io/";
            const SwiggyApi = `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${id}&catalog_qa=undefined&submitAction=ENTER`;
            const response = await fetch(proxyserver+SwiggyApi);
            const data = await response.json();
            const tempdata = data?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards;
            const Filterdata = tempdata?.filter((item)=> "title" in item?.card?.card);
            SetheadData(data.data.cards[2].card.card)
            SetrestData(Filterdata);
            Dispatch(AddmenuItems(data))
        }    
    
        if(menudata?.length==0)
        fetchdata();
        else
        {
            const tempdata = menudata?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards;
            const Filterdata = tempdata?.filter((item)=> "title" in item?.card?.card);
            SetheadData(menudata?.data?.cards[2]?.card?.card)
            SetrestData(Filterdata);
        }
    
    
        },[])
      
        if(!restData?.length)
        return <div></div>



    

    return(
         <div>
          <MenuHead restData={headData}/>

          <div className="mt-20 w-[50%] mx-auto">
          <Link to={`/city/delhi/${id}/search`} >
          <p className="w-full h-5 mt-8 text-gray-700 rounded-xl bg-gray-100 py-6 justify-center font-semibold flex items-center" >Search for dishes</p>
          </Link>
          </div>
          
          <div className="w-[50%] mx-auto mt-7">
            <button onClick={()=> SetSelect(isSelect=="veg"?null:"veg")} className={`mr-3 border-2 rounded-xl font-bold text-green-800 border-green-700 text-base px-5 hover:bg-green-600 hover:text-white ${isSelect=="veg"?"bg-green-700 text-white ":"bg-gray-100"}`}>VEG</button>
            <button onClick={()=> SetSelect(isSelect=="nonveg"?null:"nonveg")} className={`border-2 rounded-xl font-bold  text-green-800 border-green-700 text-base px-1  hover:bg-red-600 hover:text-white ${isSelect=="nonveg"?"bg-red-600 text-white":"bg-gray-100"}`}>NON-VEG</button>
          </div>

         <div className="w-[50%] mx-auto ">
            {
               restData?.map((dishes)=> <Menu key={dishes?.card?.card?.title} cName="menu" data={dishes?.card?.card} selected={isSelect}></Menu> )
            }
        </div>
        </div>
    )
}