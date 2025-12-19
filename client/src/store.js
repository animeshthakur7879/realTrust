import {configureStore} from '@reduxjs/toolkit'
import admin from './features/admin/adminSlice.js'
import form from './features/form/formSlice.js'

const store = configureStore(
    {
        reducer: {admin , form}
    }
)

export default store;