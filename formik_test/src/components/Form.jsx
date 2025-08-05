
import {useFormik} from "formik" ;
import * as YUP from "yup" ;

function Form ()
{

    let formik = useFormik({

        initialValues : {
            name : "", 
            email : "" ,
            password : ""
        } ,

        validationSchema : YUP.object({
            name : YUP.string().min(2 , "minimum character should be 2").max(6,"maximum character should be 6").required("name should be required") ,
            email : YUP.string().email() 
        }),

        onSubmit : function(values){
            console.log(values) ;
        }

    }) ;

    return (<>
    
        <div>

            <form onSubmit={formik.handleSubmit}>

                <div id="nameDiv">
                    <label htmlFor="name">Enter your name : </label>
                    <input onChange={formik.handleChange} type="text" name="name" />
                    {formik.errors.name && <p style={{color:"red"}}>{formik.errors.name}</p>}
                </div>

                <div id="emailDiv">
                    <label htmlFor="email">Enter your email : </label>
                    <input onChange={formik.handleChange} type="email" name="email" />
                </div>

                <div id="passwordDiv">
                    <label htmlFor="password">Enter your password : </label>
                    <input onChange={formik.handleChange} type="password" name="password" />
                </div>

                <button type="submit">Submit</button>

            </form>

        </div>
    
    </>)
}

export {Form}