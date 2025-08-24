import { Groceriesdata } from "../utils/groceries"
import GroceryCard from "./GroceryCard"

export default function GroceriesCards(){

    return(
        <> 
        <div className="max-w-[80%] container mx-auto my-15 ">
         <h2 className="font-serif font-bold text-2xl  text-[#02060CEB]">Shop groceries on instamart</h2>
         <div className="flex gap-5 overflow-x-scroll py-5">{
            Groceriesdata.map((data)=> <GroceryCard key={data.id} Grocery={data} />)
         }</div>

         </div>
        </>
    )
}