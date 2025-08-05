import { memo } from "react"


function Test ()
{
    console.log("Test is rendering ***")

    return <h5>This is Test Component</h5>
}

let MemorizedTest = memo(Test) ;

export {MemorizedTest}