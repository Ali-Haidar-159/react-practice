import { Navigate } from "react-router-dom";


function Protected ({isLoggedin , children})
{

    if(isLoggedin)
    {
        return children ;
    }
    else
    {
        return <Navigate to="/" replace/>
    }

}

export {Protected}