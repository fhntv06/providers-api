import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  data: []
}

const sliceProvidersData = createSlice({
  name: 'providersData',
  initialState,
  reducers: {
    setProvidersData: (state, action) => {
      state.data = action.payload.data
    }
  }
})

export const { setProvidersData } = sliceProvidersData.actions
export const providersDataReducer = sliceProvidersData.reducer
