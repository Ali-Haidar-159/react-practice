import { useRef , useReducer} from "react";
import {ToastContainer , toast} from "react-toastify" ;

import data from "../Asset/data.json" ;
import {Modal} from "./Modal" ;

function Test ()
{

    // let [allBooks , setAllBooks] = useState(data) ;
    // let [isModalOpen , setIsModalOpen] = useState(false) ;
    // let [modalText , setModalText] = useState("") ;

    function reducer (presentState , action)
    {

        if(action.type === "ADD")
        {

            let newAllBooks = [...presentState.allBooks , action.payload] ;

            return {

                allBooks : newAllBooks , 
                isModalOpen : true ,
                modalText : "Book is added"

            }

        }
        else
        {
            let updateAllBooks = presentState.allBooks.filter(function(item){
                return item.id !== action.payload ;
            }) ;

            return {
                allBooks : updateAllBooks
            }  
        }

    }

    let [allStates , dispatch] = useReducer(reducer , {

        allBooks : data ,
        isModalOpen : false ,
        modalText : ""

    })

    let bookNameRef = useRef() ;

    function submitHandler (e)
    {
        e.preventDefault() ;

        if(bookNameRef.current.value !== "")
        {
            let newBook = {
                id : new Date().getTime().toString() ,
                name : bookNameRef.current.value 
            }

            // setAllBooks(function(pv){

            //     return [...pv , newBook] ;

            // })

            // setIsModalOpen(true) ;
            // setModalText("Book is added") ;

            dispatch({

                type : "ADD" ,
                payload : newBook

            })

            bookNameRef.current.value = "" ;
        }
        else
        {
            toast.error("Enter A Valid Book Name !!!") ;
        }
    }

    function deleteHandler(id)
    {
        dispatch({

            type : "REMOVE" ,
            payload : id 

        })
    }

    return (<>
    
        <div>

            <h2>Book List</h2>

            <form onSubmit={submitHandler}>

                <div>
                    <label htmlFor="bookName">Enter a book name : </label>
                    <input type="text" ref={bookNameRef} />
                    <button type="submit">Add   </button>
                </div>

            </form>

            {allStates.isModalOpen && <Modal msg={allStates.modalText} />}
            
            <ul>
                {allStates.allBooks.map(function(item){
                    return <li>{item.name} <button onClick={function(){deleteHandler(item.id)}}>Remove</button></li>
                })}
            </ul>

            <ToastContainer/>            

        </div>

    </>)

}

export {Test}