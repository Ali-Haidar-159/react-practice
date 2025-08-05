import { useFormik } from 'formik';
import * as Yup from 'yup';

function Form ()
{

    // let [name , setName] =  useState("") ;
    // let [email , setEmail] =  useState("") ;
    // let [password , setPassword] =  useState("") ;

    let formik = useFormik({
        initialValues : {
            name : "" ,
            email : "" ,
            password : ""
        } , 

        validationSchema: Yup.object({
            name: Yup.string().min(2, "Must have 2 characters").required("Name is required"),
            email: Yup.string().email("Invalid email").required("Email is required"),
            password: Yup.string().min(4, "Must have 4 characters").required("Password is required")
        }) ,

        onSubmit : function(values){
            console.log(values)
        }
    })

    // function nameHandler(e)
    // {
    //     setName(function(pv){
    //         return name = e.target.value ;
    //     })
    // }

    // function emailHandler(e)
    // {
    //     setEmail(function(pv){
    //         return email = e.target.value ;
    //     })
    // }

    // function passwordHandler (e)
    // {
    //     setPassword (function(pv){
    //         return password = e.target.value ;
    //     })
    // }

    // function submitHandler (e)
    // {
    //     e.preventDefault() ;
    //     console.log({name,email,password}) ;
    // }

    return (

        <form onSubmit={formik.handleSubmit}>

            <div>
                <label>Name : </label>
                <input name="name" value={formik.values.name} onChange={formik.handleChange} type="text" />
                <p style={{color:"red"}}>{formik.errors.name}</p>
            </div>
            <div>
                <label>Email : </label>
                <input name="email" value={formik.values.email} onChange={formik.handleChange} type="email" />
                <p style={{color:"red"}}>{formik.errors.email}</p>
            </div>
            <div>
                <label>Password : </label>
                <input name="password" value={formik.values.password} onChange={formik.handleChange} type="password" />
                <p style={{color:"red"}}>{formik.errors.password}</p>
            </div>

            <button type="submit">submit</button>

        </form>

    )
}

export {Form}