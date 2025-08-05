import { createSlice } from "@reduxjs/toolkit";

export let counterSlice = createSlice({

    name : "Counter-App" ,
    initialState : {
        count : 0
    } ,
    reducers : {
        increaseReducer : function (state){
            state.count = state.count + 1 ;
        },
        decreaseReducer : function (state){
            state.count = state.count - 1 ;
        } ,
        resetReducer : function (state){
            state.count = 0 ;
        }
    }

})

export default counterSlice.reducer ;
export let {increaseReducer , decreaseReducer , resetReducer} = counterSlice.actions ;
