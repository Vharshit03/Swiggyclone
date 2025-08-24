import { dineoutRestaurants } from "../utils/dinedata";
import DineCard from "./dineCard";

export default function Dineout(){

    return (
        <div className="max-w-[80%] mx-auto">
        <p className="text-2xl font-bold font-serif text-[#02060CEB]" >Discover best restaurants on Dineout</p>
        <div className="flex gap-2   overflow-scroll my-6">
            {
                dineoutRestaurants.map((dine)=> <DineCard key={dine.info.id} dine={dine}></DineCard>)
            }
        </div>
        </div>
    )
}