import { ToastContainer, toast } from 'react-toastify';

function App ()
{

    function handlerForAdd()
    {
        // alert("User Is Added ✅") ;
        // toast("User Is Added ✅") ;
        toast.success("Success!", { position: "top-right" });
    }

    function handlerForDelete()
    {
        // alert("User Is Added ❌") ;
        toast("User Is Added ❌") ;
    }

    return (

        <div>

            <h1>To Do App</h1> 
            <button onClick={handlerForAdd}>Click To Add</button>
            <button onClick={handlerForDelete}>Click To Delete</button>

            <ToastContainer />

        </div>

    )

}

export {App}