
export default function DineCard({dine}){

    return(
        <div className="relative flex-none">
        <img  src={"https://media-assets.swiggy.com/swiggy/image/upload/"+ dine.info.mediaFiles[0].url}  className="w-80 h-47 rounded-2xl z-10 " />
        <p className="absolute left-1 bottom-2 text-white text-md font-bold z-30">{dine.info.name}</p>
        <p className="absolute bottom-2 right-1 text-white text-xl font-bold z-30">{dine.info.rating.value}</p>
        <div className="h-1/2 bg-gradient-to-t w-full from-black/95 to-transparent rounded-b-2xl absolute left-0 bottom-0 z-20"></div>
        </div>
    )
}