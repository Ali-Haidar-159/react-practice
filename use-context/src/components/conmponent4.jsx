
import { useContext } from "react"
import { userContext } from "./context"

function Component4()
{
    let {user , text} = useContext(userContext) ;

    console.log(user)

    return (<>
    
        <h2>{user.name}</h2>
        <h2>{user.id}</h2>
        <h2>{text}</h2>
        
    </>)
}

export {Component4}