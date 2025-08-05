import { Provider } from "react-redux"
import { Counter } from "./components/Counter"
import { createStore } from "redux"
import { reducerFun } from "./config-redux/redux"

function App()
{

    let myStore = createStore(reducerFun) ;

    return (

        <Provider store={myStore}>

            <div>

                <Counter />

            </div>

        </Provider>

    )

}

export {App}
