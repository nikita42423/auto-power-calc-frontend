import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { logout } from '../../entities/user/model/authSlice'
import { POWER_LIMIT_MAX, POWER_LIMIT_MIN } from './PowerFilter'

const initialState = { powerMin: POWER_LIMIT_MIN, powerMax: POWER_LIMIT_MAX }

// Фильтр по мощности хранится в store, поэтому не сбрасывается при переходе между страницами
const filterSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    setPowerMin: (state, action: PayloadAction<number>) => {
      state.powerMin = action.payload
    },
    setPowerMax: (state, action: PayloadAction<number>) => {
      state.powerMax = action.payload
    },
  },
  // при выходе пользователя фильтр сбрасывается
  extraReducers: (builder) => builder.addCase(logout, () => initialState),
})

export const { setPowerMin, setPowerMax } = filterSlice.actions
export const filterReducer = filterSlice.reducer
