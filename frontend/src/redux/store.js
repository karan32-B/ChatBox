import {configureStore} from "@reduxjs/toolkit";
import userReducer from "./userSlice.js";

//4:27

const store = configureStore({
    reducer:{
        user : userReducer

    }
});
export default store;