import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  data: []
}

const sliceRulesData = createSlice({
  name: 'rulesData',
  initialState,
  reducers: {
    setRulesData: (state, action) => {
      state.data = action.payload.data
    }
  }
})

export const { setRulesData } = sliceRulesData.actions
export const rulesDataReducer = sliceRulesData.reducer
