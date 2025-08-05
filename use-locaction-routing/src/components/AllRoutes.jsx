import { Route, Routes } from "react-router-dom";
import {Home} from "./Home" ;
import {About} from "./About" ;
import {Contact} from "./Contact" ;
import {Error} from "./404" ;
import { Protected } from "./Protected";
import { useState } from "react";


function AllRoutes()
{

    let [isLoggedin , setIsLogIn] =  useState(false) ;

    return (<>

        {isLoggedin ? <button onClick={function(){setIsLogIn(!true)}}>Logout</button> :  <button onClick={function(){setIsLogIn(!false)}}>Login</button>}
    
        <Routes>

            <Route path="/" element={<Home/>}/>
            <Route path="/contact" element={

                    <Protected isLoggedin={isLoggedin}>{<Contact/>}</Protected>

            }/>
            <Route path="/about" element={<About/>}/>
            <Route path="*" element={<Error/>}/>

        </Routes>
    
    </>)
}

export {AllRoutes}