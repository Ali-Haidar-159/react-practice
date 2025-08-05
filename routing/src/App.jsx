
import {BrowserRouter} from "react-router-dom" ;
import { AllRoutes } from "./components/AllRoutes";

function App()
{
    return <div>

        <BrowserRouter>

                <AllRoutes />

        </BrowserRouter>

    </div>
}

export {App} 