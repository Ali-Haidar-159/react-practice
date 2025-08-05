import { useState } from "react"

function Form2 ()
{

    let [name,setName] = useState("") ;
    let [id,setId] = useState("") ;


    function handler (e)
    {
        let fieldName = e.target.name ; 

        if(fieldName === "name")
        {
            setName(function(){
                return name = e.target.value ;
            })
        }
        else
        {
            setId(function(){
                return id = e.target.value ;
            }) ;
        }
        
    }

    function submitHandler(e)
    {
        e.preventDefault() ;
        console.log(name) ;
        console.log(id) ;
    }


    return (

                <div>

                    <form onSubmit={submitHandler}>

                        <input name="name" onChange={handler} type="text" placeholder="name : " />
                        <input name="id" onChange={handler} type="text" placeholder="id : " />
                        <button type="submit">Submit</button>

                    </form>

                </div>

        )
}


export {Form2}