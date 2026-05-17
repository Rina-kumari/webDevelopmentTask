import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import type { ContactFormData, ContactState } from '../../types/contactTypes';

const BASE_URL = 'http://localhost:3000/api/contacts';

const initialState: ContactState = {
    isLoading: false,
    contactList: [],
};

export const fetchAllContacts = createAsyncThunk(
    '/contact/fetchAllContacts',
    async () => {
        const result = await axios.get(`${BASE_URL}`);
        return result?.data;
    }
);


export const addContact = createAsyncThunk(
    '/contact/addContact',
    async (formData: ContactFormData) => {
        const result = await axios.post(`${BASE_URL}`, formData, {
            headers: { 'Content-Type': 'application/json' },
        });
        return result?.data;
    }
);


const contactSlice = createSlice({
    name: 'contact',
    initialState,
    reducers: {
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchAllContacts.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(fetchAllContacts.fulfilled, (state, action) => {
                state.isLoading = false;
                state.contactList = action.payload.data;
            })
            .addCase(fetchAllContacts.rejected, (state) => {
                state.isLoading = false;
                state.contactList = [];
            })   
    },
});


export default contactSlice.reducer;