import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

// Состояние авторизации. Заполняется вручную после axios-запроса /api/login (без thunk и кодогенерации)
const authSlice = createSlice({
  name: 'auth',
  initialState: { username: null as string | null },
  reducers: {
    login: (state, action: PayloadAction<string>) => {
      state.username = action.payload
    },
    logout: (state) => {
      state.username = null
    },
  },
})

export const { login, logout } = authSlice.actions
export const authReducer = authSlice.reducer
