import { Provider } from "react-redux"
import { Counter } from "./components/Counter"
import { store } from "./redux-toolkit/store"


function App()
{



    return (

        <Provider store={store}>

            <div>

                <Counter />

            </div>

        </Provider>

    )
}

export {App}