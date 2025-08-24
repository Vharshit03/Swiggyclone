
export default function Foodcard({FoodData}){

    return(
       <>  <a href={FoodData.action.link}>
            <img src={"https://media-assets.swiggy.com/swiggy/image/upload/"+ FoodData.imageId} className="max-w-36 h-45 object-cover"/>
            </a>
         </>
    )
}