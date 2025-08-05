
import { Routes , Route } from "react-router-dom" ;

import {Home} from "./Home"
import {About} from "./About"
import {Contact} from "./Contact"
import {Blog} from "./Blog"
import {Error} from "./404"
import { SingleBlog } from "./SingleBlog";

function AllRoutes()
{
    return (<Routes>
    
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/blog" element={<Blog/>}/>

        <Route path="/blog/:title" element={<SingleBlog/>}/>

        <Route path="*" element={<Error/>} />
    
    </Routes>)
}

export{AllRoutes}