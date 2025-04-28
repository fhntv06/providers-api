import { configureStore } from '@reduxjs/toolkit'
import { accountDataReducer, providersDataReducer, rulesDataReducer, channelsDataReducer, integrationDataReducer } from './slices'

export const store = configureStore({
    reducer: {
        accountData: accountDataReducer,
        providersData: providersDataReducer,
        channelsData: channelsDataReducer,
        rulesData: rulesDataReducer,
        integrationData: integrationDataReducer,
    }
})
