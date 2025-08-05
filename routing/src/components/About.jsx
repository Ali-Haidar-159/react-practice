import { useNavigate } from "react-router-dom"

function About ()
{

    let navigate = useNavigate() ;

    return (<>

        <h1>About Page</h1>

        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Neque nesciunt libero quia repellendus nulla, nostrum veniam vel officia. Alias adipisci numquam ex beatae, rerum ad dolores qui labore commodi nostrum placeat temporibus voluptates animi amet, ducimus dicta, at laborum nihil odio earum vel doloremque! Ullam sit minima ex nemo voluptatibus?</p>
        
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique dolor quaerat vero! Error, cumque, et recusandae pariatur delectus mollitia odio aliquid explicabo provident neque reiciendis.</p>

        <button onClick={function(){navigate("/blog")}}>Go To Blog</button>

    </>)
}

export {About}