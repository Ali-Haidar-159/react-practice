import { Counter } from "./components/Counter"


function App ()
{
    return (

        <div style={{ display:"flex" , justifyContent:"center" , alignItems:"center" ,  flexDirection:"column"}}>

            <h1 style={{color:"tomato" ,}}>Counter App</h1>

            <Counter />

        </div>

    )
}


export {App}