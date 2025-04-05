import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  id: 'w626034',
  provider: 'SigmaSMS',
}

const sliceAccountData = createSlice({
  name: 'userDataTelegram',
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
