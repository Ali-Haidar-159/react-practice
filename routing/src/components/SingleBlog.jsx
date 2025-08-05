import { useParams } from "react-router-dom"
import data from "../assets/data.json" ;
import { useEffect, useState } from "react";


function SingleBlog()
{

    let [allData , setAllData] = useState(data) ;
    let [singleData , setSingleData] = useState("") ;

    let {title} = useParams() ;

    useEffect(function(){

        let filteredData = allData.filter(function(item){

            return item.title === title ;

        }) ;

        setSingleData(filteredData[0].body) ;

    } , []) ;

    return (<>
    
        <h1>{title}</h1>
        <p>{singleData}</p>
        
    </>)
}

export {SingleBlog}