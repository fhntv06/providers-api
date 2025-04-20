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
    },
    {
      account_provider: 1,
      condition: "Меньше или равно",
      id: 3,
      is_keyword_register_sensitive: false,
      keyword: "Ключевая фраза",
      message_len: 50,
      provider_channel: 2,
      rank: 2,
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
