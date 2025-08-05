import { configureStore } from "@reduxjs/toolkit";
import counterSlice  from "./redux";

let store = configureStore({
    reducer : {
        counterSlice
    }
})

export {store}