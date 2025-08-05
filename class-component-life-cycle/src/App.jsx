import { Component } from "react";

class App extends Component
{

    constructor(props)
    {
        super(props) ;

        console.log("constructor") ;

        this.state = {
            counter : 0 
        }

    }

    componentDidMount()
    {
        console.log("componentDidMount") ;
    }

    componentDidUpdate()
    {
        console.log("componentDidUpdate") ;
    }

    shouldComponentUpdate()
    {
        console.log("shouldComponentUpdate") ;
        return true ;
    }

    handler ()
    {
        this.setState({
            counter : this.state.counter + 1  
        })
    }



    render ()
    {
        {console.log("render") ;}

        return <>
    
                <h2>Counter : {this.state.counter}</h2>
                <button onClick={this.handler.bind(this)}>+</button>

            </>
    }
}


export {App} 