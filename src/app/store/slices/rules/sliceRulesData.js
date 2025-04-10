import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  data: [
    {
      account_provider: 1,
      condition: "Больше или равно",
      id: 2,
      is_keyword_register_sensitive: true,
      keyword: "Проверьте ваш аккаунт",
      message_len: 5,
      provider_channel: 1,
      rank: 1,
    }
  ]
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
