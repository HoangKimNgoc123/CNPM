import { createSlice, isPending } from '@reduxjs/toolkit'

const initialState = {
    name: '',
    email: '',
    phone: '',
    address: ' ',
    access_token: '',

}

export const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        updateUser: (state, action) => 
        {
            const { name ='', email = '', access_token ='', phone = '', address ='' } = action.payload
            state.name = name  ;
            state.email = email;
            state.address = address;
            state.phone = phone;
            state.access_token = access_token;
        },
        resetUser: (state) => {
            state.name = '';
            state.email = '';
            state.access_token ='';
            state.address = '';
            state.phone = '';

        }
    },
})

// Action creators are generated for each case reducer function
export const { updateUser, resetUser } = userSlice.actions

export default userSlice.reducer