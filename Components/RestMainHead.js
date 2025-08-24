import {Link} from "react-router"
import { useSelector } from "react-redux"

export default function MainHeader(){

    const items = useSelector((state)=> state.CartSlice.items)
    const count = items.length;


    return(
        <div className="flex w-full h-20 justify-between bg-gray-100 items-center px-10 shadow-xl">
            <div className="text-3xl font-bold text-red-600">Swiggy</div>
            <Link to="/checkout"><div className="text-2xl">Cart({count})</div></Link>
        </div>
    )
}