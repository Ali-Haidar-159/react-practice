import {Card} from "./Card"

function Cards ()
{
    return <>
    
            <Card userName="ali" id="kaall"/>  {/*this is invalid*/} 
            <Card userName="ali" id={101}/>
            <Card/> {/**See default value */}

    </>
}

export {Cards}