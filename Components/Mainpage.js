import Header from "./header"
import FoodCards from "./Foodgrid"
import GroceriesCards from "./groceriesCard"    
import Dineout from "./dineout"

export default function MainPage(){

    return(
        <>
        <Header/>
        <FoodCards/>
        <GroceriesCards/>
        <Dineout/>   
        </>
    )
}