import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  id: '',
  provider: '',
}

const sliceAccountData = createSlice({
  name: 'accountData',
  initialState,
  reducers: {
    setAccountData: (state, action) => {
      state.id = action.payload.id
      state.provider = action.payload.provider
    }
  }
})

export const { setAccountData } = sliceAccountData.actions
export const accountDataReducer = sliceAccountData.reducer
