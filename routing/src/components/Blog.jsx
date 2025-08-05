
import { useState } from "react";
import data from "../assets/data.json" ;
import { Card } from "./Card";

function Blog ()
{

    let [allData , setAllData] = useState(data) ;

    function truncateBody (body,size)
    {
        if(body.length > size)
        {
            return body.slice(0,size) ;
        }
        else
        {
            return body ;
        }
    }

    return (<>

        <h1>All The Blogs</h1>

        <div>

            {allData.map(function(item){

                let {title,body} = item ;

                return <Card title={title} body={truncateBody(body , 100)} /> 

            })}

        </div>
        

    </>)
}

export {Blog}