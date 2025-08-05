import { useEffect, useReducer } from "react" ;
import {ToastContainer , toast} from "react-toastify" ;

function Counter ()
{
    // let [count , setCount] = useState(0) ;

    useEffect(function(){

        toast("Welcome To Counter App") ;

    } , []) ;

    function reducerFun(presentState , action)
    {
        switch(action.type)
        {
            case "INCREASE" : {
                return {
                    ...presentState ,
                    count : presentState.count + 1 
                }
            }
            case "DECREASE" : {
                return {
                    ...presentState ,
                    count : presentState.count - 1 
                }
            }
            case "RESET" : {
                return {
                    ...presentState ,
                    count : 0 
                }
            }
        }
    }

    let [allState , dispatch] = useReducer(reducerFun , {
        count : 0 
    })


    function increaseHandler()
    {
        // setCount(function(pv){
        //     return count = pv + 1 ;
        // })
        dispatch({
            type : "INCREASE" 
        })
    }

    function decreaseHandler ()
    {
        // setCount(function(pv){
        //     return pv-1 ;
        // })

        dispatch({
            type : "DECREASE" 
        })
    }

    function resetHandler ()
    {
        // setCount(function(pv){
        //     return 0 ;
        // })

        dispatch({
            type : "RESET" 
        })
    }
    
    return (<>
    
        <h2>Count : {allState.count}</h2>
        <div>
            <button onClick={increaseHandler} disabled={allState.count===5 ? true : false} >Increase</button>
            <button onClick={decreaseHandler} disabled={allState.count===-5 ? true : false} >Decrease</button>
            <button onClick={resetHandler}>Reset</button>
        </div>

        <ToastContainer />
        
    </>)

}

export {Counter}