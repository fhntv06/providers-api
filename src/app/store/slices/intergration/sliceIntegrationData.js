import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  data: [],
  definitiveIntegration: false
}

const sliceIntegrationData = createSlice({
  name: 'integrationData',
  initialState,
  reducers: {
    setIntegrationData: (state, action) => {
      state.data = action.payload.data
      state.definitiveIntegration = action.payload.definitiveIntegration
    }
  }
})

export const { setIntegrationData } = sliceIntegrationData.actions
export const integrationDataReducer = sliceIntegrationData.reducer
