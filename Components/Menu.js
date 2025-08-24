import {useState} from "react";
import DishCard from "./dishCard";

export default function Menu({data,cName,selected}){

  const [isOpen,SetisOpen]= useState(true);

  if(!isOpen)
  {
    return(
      <div className="w-full">
       <div className="flex justify-between">
         <p className="text-xl font-bold">{data?.title + "("+ data?.itemCards?.length + ")"}</p>
         <button className=" mr-10 text-2xl  font-bold" onClick={(()=> SetisOpen(!isOpen))}>{isOpen?'˄':'˅'}</button>
       </div>
       <div className="w-full h-5 bg-gray-100"></div>
      </div>
    )
  }


  if('categories' in data)
  {
    return(
      <>
      <div className="w-full">
        <div className="flex justify-between">
         <p className="text-xl font-bold mb-3">{data?.title}</p>
        </div>
        {
          data?.categories.map((item)=> <Menu key={item?.title} data={item} cName="catgory" selected={selected}></Menu>)
        }
        <div className="w-full h-5 bg-gray-100"></div>
      </div>
      </>
    )
  } 

   if('carousel' in data)
    return <div></div>

   if(selected=="veg")
   {
    const filter = data?.itemCards?.filter((food)=> "isVeg" in food?.card?.info );

     return(
      <div className="w-full">
        <div className="flex justify-between">
         <p className="text-xl font-bold">{data?.title + "("+ filter.length + ")"}</p>
         <button className=" mr-10 text-2xl font-bold" onClick={(()=> SetisOpen(!isOpen))}>{isOpen?'˄':'˅'}</button>
        </div>
         <div>
            {
              filter.map((dish)=> <DishCard key={dish?.card?.info?.id} data={dish?.card?.info}></DishCard> )
            }
         </div>
        {((cName=="menu")?<div className="w-full h-5 bg-gray-100"></div>:<hr className="text-gray-300"></hr>)}
       </div>
     )
   }

    if(selected=="nonveg")
   {
     const filter = data?.itemCards?.filter((food)=> !("isVeg" in food?.card?.info) );
     
      return(
      <div className="w-full">
        <div className="flex justify-between">
         <p className="text-xl font-bold">{data?.title + "("+ filter?.length + ")"}</p>
         <button className=" mr-10 text-2xl font-bold" onClick={(()=> SetisOpen(!isOpen))}>{isOpen?'˄':'˅'}</button>
        </div>
         <div>
            {
              filter?.map((dish)=> <DishCard key={dish?.card?.info?.id} data={dish?.card?.info}></DishCard> )
            }
         </div>
        {((cName=="menu")?<div className="w-full h-5 bg-gray-100"></div>:<hr className="text-gray-300"></hr>)}
       </div>
     )
   }


    return(
       <div className="w-full">
        <div className="flex justify-between">
         <p className="text-xl font-bold">{data?.title + "("+ data?.itemCards?.length + ")"}</p>
         <button className=" mr-10 text-2xl font-bold" onClick={(()=> SetisOpen(!isOpen))}>{isOpen?'˄':'˅'}</button>
        </div>
         <div>
            {
              data?.itemCards?.map((dish)=> <DishCard key={dish?.card?.info?.id} data={dish?.card?.info}></DishCard> )
            }
         </div>
        {((cName=="menu")?<div className="w-full h-5 bg-gray-100"></div>:<hr className="text-gray-300"></hr>)}
       </div>
    )
}