import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  data: {

  }
}

const sliceIntegrationData = createSlice({
  name: 'integrationData',
  initialState,
  reducers: {
    setAccountData: (state, action) => {
      state.data = action.payload.data
    }
  }
})

export const { setIntegrationData } = sliceIntegrationData.actions
export const integrationDataReducer = sliceIntegrationData.reducer
