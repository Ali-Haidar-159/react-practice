import { useState } from "react"

function Info()
{

    let [toggle , setToggle] = useState(true) ;
    let data = <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque velit quaerat corrupti eligendi nemo vero consectetur illum, expedita suscipit aliquid sunt doloribus tempore laudantium iusto.</p>


    return <div style={{padding:"10px", margin:"10px" , backgroundColor:"pink",textAlign:"center"}}>

        {toggle && data}

        {/* <button onClick={function(){setToggle(true)}}>show</button>
        <button onClick={function(){setToggle(false)}}>hide</button> */}

        <button onClick={function(){setToggle(!toggle)}}>{toggle ? "hide" : "show"}</button>

        {/* !true = false 
        !false = true */}

    </div>
}

export {Info}