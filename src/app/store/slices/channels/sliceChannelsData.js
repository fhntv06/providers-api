import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  data: []
}

const sliceChannelsData = createSlice({
  name: 'channelsData',
  initialState,
  reducers: {
    setChannelsData: (state, action) => {
      state.data = action.payload.data
  }}
})

export const { setChannelsData } = sliceChannelsData.actions
export const channelsDataReducer = sliceChannelsData.reducer
