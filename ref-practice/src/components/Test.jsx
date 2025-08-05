import { Component, createRef } from "react";


class Test extends Component
{

    constructor(props)
    {
        super(props) ;

        this.state = {

        }

        this.submitHandler = this.submitHandler.bind(this) ;

        this.userNameRef = createRef() ;
    }

    submitHandler(e)
    {
        e.preventDefault() ;

        console.log(this.userNameRef.current) ;
        console.log(this.userNameRef.current.value) ;
    }

    render ()
    {
        return <>

            <form onSubmit={this.submitHandler}>

                <div>

                    <label htmlFor="userName">Enter Name : </label>
                    <input type="text" ref={this.userNameRef}/>

                </div>

                <div>

                    <label htmlFor="password">Enter Password : </label>
                    <input type="password" />

                </div>

                <div>

                    <button type="submit">Register</button>

                </div>

            </form>

        </>
    }

}

export {Test}