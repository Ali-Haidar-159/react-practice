import { Link } from "react-router-dom"


function Card(props)
{
    return <div>

        <h2>{props.title}</h2>
        <p>{props.body}</p>
        <Link to={props.title} >Learn More</Link>

    </div>
}

export {Card}