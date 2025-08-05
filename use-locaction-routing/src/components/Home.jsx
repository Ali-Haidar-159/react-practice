import {Component} from "react" ;
import {Link} from "react-router-dom" ;

class Home extends Component
{

    constructor(props)
    {
        super(props) ;

        this.state = {

        }

    }

    render()
    {
        return (<>
        
            <h1>Home Page</h1>

            <ul>

                <li> <Link to="/about" state={{name:"Ali"}}>About</Link></li>
                <li><Link to="/contact" >Contact</Link></li>

            </ul>


        </>)
    }

}

export {Home}