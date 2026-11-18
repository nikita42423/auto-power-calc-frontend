import { configureStore } from '@reduxjs/toolkit'
import { useDispatch, useSelector } from 'react-redux'
import { devicesReducer } from '../entities/device/model/devicesSlice'
import { authReducer } from '../entities/user/model/authSlice'
import { filterReducer } from '../features/PowerFilter/filterSlice'


export const store = configureStore({
  reducer: {
    auth: authReducer,
    filter: filterReducer,
    devices: devicesReducer
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()
