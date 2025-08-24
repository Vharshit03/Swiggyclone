import {foodgrids} from "../utils/fooddata"
import Foodcard from "./Foodcard"


export default  function FoodCards(){

    return(
        <div className="w-[80%] container mx-auto flex overflow-x-scroll pt-20">
            {
                foodgrids.map((FoodData)=> <Foodcard key={FoodData.id} FoodData={FoodData} />)
            }
        </div>
    )
}