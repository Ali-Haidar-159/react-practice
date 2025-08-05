import { useDispatch, useSelector } from "react-redux"
import { increase } from "../config-redux/redux";

function Counter ()
{

    let count = useSelector(function(state){
        return state.count ;
    })

    let dispatch = useDispatch() ;

    function handler()
    {
        dispatch(increase()) ;
    }

    return (<>
    
        <h1>Counter : {count}</h1>
        <button onClick={handler}>Increase</button>
        
    </>)
}

export {Counter}