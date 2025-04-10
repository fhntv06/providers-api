import { configureStore } from '@reduxjs/toolkit'
import { accountDataReducer, providersDataReducer, rulesDataReducer, channelsDataReducer } from './slices'

export const store = configureStore({
    reducer: {
        accountData: accountDataReducer,
        providersData: providersDataReducer,
        channelsData: channelsDataReducer,
        rulesData: rulesDataReducer,
    }
})