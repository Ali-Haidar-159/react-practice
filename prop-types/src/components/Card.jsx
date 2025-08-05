
import PropTypes from "prop-types"

function Card (props)
{
    return <>
    
            <h1>Name : {props.userName}</h1>
            <h2>Id : {props.id}</h2>

    </>
}

Card.propTypes = {

    userName : PropTypes.string ,
    id : PropTypes.number

}

Card.defaultProps = {
    userName : "No Name" ,
    id : 0
}


export {Card}