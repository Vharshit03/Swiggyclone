
export default  function GroceryCard({Grocery}){

    return(
        <>
          <div >
          <img className="max-w-36 h-45" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+Grocery.imageId}/>
           <h3 className="max-w-36 text-center text-xl font-serif font-bold text-[#02060CBF]">{Grocery.action.text}</h3>
           </div>
        </>
    )
}