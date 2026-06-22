import {configureStore} from "@reduxjs/toolkit";
import countReducer from "./Slice"

 const Store = configureStore({
    reducer: {
    Count: countReducer,
    }
})

export default Store
