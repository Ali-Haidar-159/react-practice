import "./CSS/style.css"
import { useEffect, useState } from "react"

function App ()
{


    let isCorrect = true ;

    let [isValid , setIsValid] = useState(false) ;
    let [data, setData] = useState("") ;

    function inputHandler (e)
    {
        setData(e.target.value) ;
    }

    useEffect(function(){

        if(data.length < 2)
        {
            setIsValid(false) ;
        }
        else
        {
            setIsValid(true) ;
        }

    } , [data])

    return (

        <div>
            
            <h2 className={isCorrect ? "design" : "design2" }>Hello Guys</h2>

            <input style={{backgroundColor : isValid ? "green" : "red" , color:"white"}} onChange={inputHandler} type="text"/>

        </div>
    )

}

export {App}