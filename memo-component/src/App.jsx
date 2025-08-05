import { useMemo, useState } from "react"
import { MemorizedTest } from "./components/Test";


function App ()
{

    let [count , setCount] = useState(0) ;

    function handler ()
    {
        setCount(function(pv){
            return count = pv + 1 ;
        })
    }

    let calNum = useMemo(function(){

        let number = 0 ;

        for(let i=0 ; i<1000000000 ; i++)
        {
            number ++ ;
        }

        return number ;

    } , []) ;

    console.log("App is rendering !") ;

    return (

        <div>

            <h2>Counter : {count}</h2>
            <button onClick={handler}>increase</button>

            <h1>Number : {calNum}</h1>

            <MemorizedTest />

        </div>

    )
}

export {App}