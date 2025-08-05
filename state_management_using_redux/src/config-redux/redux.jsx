let allState = {

    count : 0 

}

function increase()
{
    return {
        type : "INCREASE"
    }
}

function decrease()
{
    return {
        type : "DECREASE"
    }
}


function reducerFun(presentState=allState , action)
{
    if(action.type === "INCREASE")
    {
        return {
            ...presentState ,
            count : presentState.count + 1 
        }
    }
    else if(action.type === "DECREASE")
    {
        return {
            ...presentState ,
            count : presentState.count - 1 
        }
    }
    else
    {
        return presentState
    }
}

export {reducerFun , increase , decrease}