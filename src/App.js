import React from "react";
import ReactDom from "react-dom/client"
import {BrowserRouter,Routes,Route,Link} from  "react-router"
import Restaurant from "../Components/restaurant";
import MainPage from "../Components/Mainpage";
import RestaurantMenu from "../Components/restMenu";
import Searchbar from "../Components/searchbar";
import SecondaryHome from "../Components/Secondaryhome";
import {Provider} from "react-redux"
import {Store} from "../utils/Store/stores"
import Checkout from "../Components/checkout";


function App(){

    return(
        <Provider store={Store}>
        <BrowserRouter>
           <Routes>
              <Route path="/" element={<MainPage/>} ></Route>
              <Route element={<SecondaryHome/>}>
              <Route path="/restaurant" element={<Restaurant/>}></Route>
              <Route path="/city/delhi/:id" element={<RestaurantMenu/>}></Route>
              <Route path="/city/delhi/:id/search" element={<Searchbar/>} ></Route>
              </Route>
              <Route path="/checkout" element={<Checkout></Checkout>}></Route>
           </Routes>
        </BrowserRouter>
        </Provider>
    )
}

ReactDom.createRoot(document.getElementById("root")).render(<App/>)