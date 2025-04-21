import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  data: {
    id: 1,
    account: 'w626034',
    provider: 'SigmaSMS',
    is_active: true,
    json_settings: {
      Names: {},
      'Content-Type': '',
      Authorization: ''
    },
    default_channel: {
      id: 1,
      provider: '',
      channel_type: ''
    }
  }
}

const sliceAccountData = createSlice({
  name: 'accountData',
  initialState,
  reducers: {
    setAccountData: (state, action) => {
      state.data = action.payload.data
    }
  }
})

export const { setAccountData } = sliceAccountData.actions
export const accountDataReducer = sliceAccountData.reducer
