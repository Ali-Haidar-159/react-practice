import { useDispatch, useSelector } from "react-redux"
import { decreaseReducer, increaseReducer, resetReducer } from "../redux-toolkit/redux";

function Counter ()
{

    let count = useSelector(function(state){
        return state.counterSlice.count ;
        // console.log(state)
        }) ;

    let dispatch = useDispatch() ;

    return (<>
    
        <h1>Count : {count}</h1>
            <button onClick={function(){
                dispatch(increaseReducer()) ;
            }}>Increase</button>

            <button onClick={function(){
                dispatch(decreaseReducer()) ;
            }}>Decrease</button>

            <button onClick={function(){
                dispatch(resetReducer()) ;
            }}>Reset</button>
        
    </>)
}

export {Counter}