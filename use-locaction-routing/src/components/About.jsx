import { useSearchParams } from "react-router-dom"

function About ()
{

    let [searchParams , setSearchParams] = useSearchParams() ;

    let title = searchParams.get("title") ;

    return (<>

        <h1>About Page</h1>

        <h2>{title}</h2>

        <button onClick={function(){setSearchParams({title : "Haidar"})}}>Click to change the query parameter</button>

    </>)
}

export {About}