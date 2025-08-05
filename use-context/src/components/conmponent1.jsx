import { useState } from "react"
import { Component2 } from "./conmponent2"

import { userContext } from "./context"


function Component1()
{

    let [user , setUser] = useState({id:101 , name : "Ali Haidar"})
    let [text, setText] = useState("my name is Ali") ;

    return (<>

        <userContext.Provider value={{user , text}}>

            <Component2/>

        </userContext.Provider>

        
        
    </>)
}

export {Component1}