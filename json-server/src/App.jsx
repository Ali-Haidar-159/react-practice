import { useEffect, useState } from "react"


function App ()
{

    let [allData , setAllData] = useState([]) ;


    function getAllData ()
    {
        fetch("http://localhost:3001/users" , {
            method : "GET"
        })
        .then(function(r1){

            if(r1.ok)
            {
                return r1.json() ;
            }

        })
        .then(function(r2){
            setAllData(function(){
                return r2 ;
            })
        })
        .catch(function(err){
            alert(err) ;
        })
    }

    useEffect(function(){

        getAllData() ;

    } , []) ;

    return (

        <div>

            {allData.map(function(item , index){
                let {ID , name , subjects} = item ;
                return <div key={index}>
                    <h2>{name}</h2>
                    <p>{ID}</p>
                    <p>{subjects}</p>
                </div>
            })}

        </div>

    )
}

export {App}