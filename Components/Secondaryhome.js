import MainHeader from "./RestMainHead"
import {Outlet} from "react-router"

export default function SecondaryHome(){

    
    return(

        <>
          <MainHeader/>
          <Outlet/>
        </>
    )
}