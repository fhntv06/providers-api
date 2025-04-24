import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  data: []
}

const sliceRulesData = createSlice({
  name: 'rulesData',
  initialState,
  reducers: {
    setRulesData: (state, action) => {
      const items = action.payload.data
      
      items.sort((a, b) => a.rank - b.rank)
      
      state.data = items
    }
  }
})

export const { setRulesData } = sliceRulesData.actions
export const rulesDataReducer = sliceRulesData.reducer
