import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  id: 1,
  account: 'w626034',
  provider: 'SigmaSMS',
  is_active: true,
  json_settings: {
    Names: {
      vk: {
        sender: 'sigmamessaging'
      },
      sms: {
        sender: 'B-Media'
      },
      whatsapp: {
        sender: '74952255036'
      }
    },
    'Content-Type': 'application/json',
    Authorization: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjBhZDg1NzBkLWNiZmUtNGU3NC04MWRlLWJkZDMxM2UxMDQwMyIsInVzZXJuYW1lIjoicmdpbHlhemV2MDEiLCJpYXQiOjE3NDQzNzQwMTYsImV4cCI6MTc0NDQ2NDAxNiwiaXNzIjoiU2lnbWFTTVMifQ.xyU1-NMdDu5QSoYgnMvWUq5g7CXbfaKPaKx8Jo6UKME'
  },
  default_channel: {
    id: 1,
    provider: 'SigmaSMS',
    channel: 'SMS'
  }
}

const sliceAccountData = createSlice({
  name: 'accountData',
  initialState,
  reducers: {
    setAccountData: (state, action) => {
      state.id = action.payload.id
      state.provider = action.payload.provider
    }
  }
})

export const { setAccountData } = sliceAccountData.actions
export const accountDataReducer = sliceAccountData.reducer
