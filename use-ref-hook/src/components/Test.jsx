import {useRef} from "react" ;

function Test ()
{

    let userNameRef = useRef() ;
    let passwordRef = useRef() ;

    function submitHandler (e)
    {
        e.preventDefault() ;
        console.log(userNameRef.current.value) ;
        console.log(passwordRef.current.value) ;
    }

    return (<>
    
            <form onSubmit={submitHandler}>

                <div>
                    <label htmlFor="userName">Enter your name : </label>
                    <input type="text" ref={userNameRef} />
                </div>

                <div>
                    <label htmlFor="password">Enter your password : </label>
                    <input type="password" ref={passwordRef} />
                </div>

                <div>
                    <button type="submit">Register</button>
                    <button type="reset">Reset</button>
                </div>

            </form>

    </>)

}

export {Test}