import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface initialState {
    userID: string
    loading: boolean
}


const initialState:initialState = {
    userID: '',
    loading: true
}

const authSlice = createSlice({
    name:'auth',
    initialState,
    reducers: {
        setUser:(state, action:PayloadAction<string>) => {
            state.userID = action.payload
            state.loading = false
        },
        clearUserID:(state) => {
            state.userID = ""
            state.loading = false
        }
    }
})


export const {setUser, clearUserID} = authSlice.actions
export default authSlice.reducer


