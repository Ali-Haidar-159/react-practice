import {Component} from "react" ;

class Form extends Component
{

    constructor(props)
    {
        super(props) ;

        this.state = {
            name : "" ,
            id : ""
        }

    }


    handler (e)
    {
        let fieldName = e.target.name ; 

        if(fieldName === "name")
        {
            this.setState({
            name : e.target.value 
            })
        }
        else
        {
            this.setState({
            
            id : e.target.value 
        })
        }
    }

    submitHandler(e)
    {
        e.preventDefault() ;
        console.log(this.state.name) ;
        console.log(this.state.id) ;
    }
    

    render()
    {
        return (

                <div>

                    <form onSubmit={this.submitHandler.bind(this)}>

                        <input name="name" onChange={this.handler.bind(this)} type="text" placeholder="name : " />
                        <input name="id" onChange={this.handler.bind(this)} type="text" placeholder="id : " />
                        <button type="submit">Submit</button>

                    </form>

                </div>

        )
    }
}

export {Form}