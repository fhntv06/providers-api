import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  data: [
    {
      id: 1,
      provider_logo: "https://yourmailings.giliazev.ru/media/sigmasms_logo_d2XLuah.jpeg",
      provider_name: "SigmaSMS",
    }
  ]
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
