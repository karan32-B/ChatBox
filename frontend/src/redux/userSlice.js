import {createSlice} from "@reduxjs/toolkit";

const userSlice = createSlice({
    name : "user",
    initialState : {
        authUser : null,
        authStatus: "checking",
        otherUsers: null,
        selectedUser: null,
    },
    reducers:{
        setAuthUser : (state, action) =>{
            state.authUser = action.payload;
            state.authStatus = action.payload ? "authenticated" : "unauthenticated";
      },
      setAuthStatus: (state, action) => {
        state.authStatus = action.payload;
      },
      setOtherUsers: (state, action)=>{
        state.otherUsers = action.payload;
      },
      setSelectedUser: (state, action)=>{
        state.selectedUser = action.payload;
      },
      
    }    
});

export const {setAuthUser, setAuthStatus, setOtherUsers, setSelectedUser} = userSlice.actions;
export default userSlice.reducer;