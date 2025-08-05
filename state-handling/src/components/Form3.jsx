
import {useFormik} from "formik"
import * as Y from "yup"

function Form3 ()
{

    let formik = useFormik({

        initialValues : {
            name : "" ,
            id : "" 
        } ,

        validationSchema : Y.object({

            name : Y.string().min(2 , "minimum 2 character needed").required("name should be required") ,
            id : Y.string().min(2 , "minimum 2 character needed").required("id should be required") 

        }) ,

        onSubmit : function(values){
            console.log(values)
        } 

    }) ;

    return (

        <div>

                    <form onSubmit={formik.handleSubmit}>

                        <input value={formik.values.name} name="name" onChange={formik.handleChange} type="text" placeholder="name : " />
                        {formik.touched.name &&formik.errors.name && <p>{formik.errors.name}</p>}
                        <input value={formik.values.id} name="id" onChange={formik.handleChange} type="text" placeholder="id : " />
                        {formik.touched.id && formik.errors.id && <p>{formik.errors.id}</p>}
                        <button type="submit">Submit</button>

                    </form>

        </div>

    )

}

export {Form3}