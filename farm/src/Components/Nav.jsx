import Home from "./Home"
import Contact from "./Contact"
import About from "./About"
import Service from "./Service"

import Kit from "./Kit"
import Calendar from "./Calendar"
import Irrigation from "./Irrigation"
import Fertilizer from "./Fertilizer"
import Guid from "./Guid"
import Check from "./Check"

import { Link, Route, Routes } from "react-router-dom";
import Footer from "./Footer"

import Land from "../Check/Land"
import Crop from "../Check/Crop"
import Equip from "../Check/Equip"
import Plan from "../Check/Plan"
import Calci from "../Check/Calci"

import Caulifolwer from "../Vegetables/Caulifolwer"
import Banana from "../Vegetables/Banana"
import Bitter from "../Vegetables/Bitter"
import Brinjal from "../Vegetables/Brinjal"
import Cabbage from "../Vegetables/Cabbage"
import Carrot from "../Vegetables/Carrot"
import Chilli from "../Vegetables/Chilli"
import Citrus from "../Vegetables/Citrus"
import Cucumber from "../Vegetables/Cucumber"
import Garlic from "../Vegetables/Garlic"
import Grape from "../Vegetables/Grape"
import Groundnut from "../Vegetables/Groundnut"
import Maize from "../Vegetables/Maize"
import Mango from "../Vegetables/Mango"
import Onion from "../Vegetables/Onion"
import Papaya from "../Vegetables/Papaya"
import Pineapple from "../Vegetables/Pineapple"
import Potato from "../Vegetables/Potato"
import Tomato from "../Vegetables/Tomato"
import Watermelon from "../Vegetables/Watermelon"


const Nav=()=>{
  return(
    <>
    <div className="bg-green-800 p-4 flex items-center justify-between">
      <div className="text-white text-xl font-bold">🌱 FarmStack</div>
      <div className="flex space-x-6">
        <Link to="/" className="text-green-100 hover:text-white font-medium px-3 py-2 rounded-lg hover:bg-green-700 transition-colors">Home</Link>
        <Link to="/Contact" className="text-green-100 hover:text-white font-medium px-3 py-2 rounded-lg hover:bg-green-700 transition-colors">Contact</Link>
        <Link to="/About" className="text-green-100 hover:text-white font-medium px-3 py-2 rounded-lg hover:bg-green-700 transition-colors">About</Link>
        <Link to="/Service" className="text-green-100 hover:text-white font-medium px-3 py-2 rounded-lg hover:bg-green-700 transition-colors">Service</Link>
      </div>
    </div>

    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/Contact" element={<Contact/>}/>
      <Route path="/About" element={<About/>}/>
      <Route path="/Service" element={<Service/>}/>

        
        <Route path ="/Check" element={<Check/>} />
        <Route path="/Kit" element={< Kit/>}/>
        <Route path="/Calendar" element={< Calendar/>}/>
        <Route path="/Irrigation" element={< Irrigation/>}/>
        <Route path="/Fertilizer" element={< Fertilizer/>}/>
        <Route path="/Guid" element={< Guid/>}/>
       

       
        <Route path ="/Land" element={<Land/>} />
        <Route path="/Crop" element={< Crop/>}/>
        <Route path="/Equip" element={< Equip/>}/>
        <Route path="/Plan" element={< Plan/>}/>
        <Route path="/Calci" element={< Calci/>}/>


        <Route path ="/Banana" element={<Banana/>} />
        <Route path ="/Bitter" element={<Bitter/>} />
        <Route path ="/Brinjal" element={<Brinjal/>}/>
        <Route path ="/Cabbage" element={<Cabbage/>} />
        <Route path ="/Carrot" element={<Carrot/>} />
        <Route path ="/Cauliflower" element={<Caulifolwer/>} />
        <Route path ="/Chilli" element={<Chilli/>} />
        <Route path ="/Citrus" element={<Citrus/>} />
        <Route path ="/Cucumber" element={<Cucumber/>} />
        <Route path ="/Garlic" element={<Garlic/>} />
        <Route path ="/Grape" element={<Grape/>} />
        <Route path ="/Groundnut" element={<Groundnut/>} />
        <Route path ="/Maize" element={<Maize/>} />
        <Route path ="/Mango" element={<Mango/>} />
        <Route path ="/Onion" element={<Onion/>} />
        <Route path ="/Papaya" element={<Papaya/>} />
        <Route path ="/Pineapple" element={<Pineapple/>} />
        <Route path ="/Potato" element={<Potato/>} />
        <Route path ="/Tomato" element={<Tomato/>} />
        <Route path ="/Watermelon" element={<Watermelon/>} />
  
    </Routes>
    <Footer/>
    </>
  )
}
export default Nav