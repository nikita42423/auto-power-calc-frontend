import { createAsyncThunk, createSlice, isFulfilled, isPending, isRejected } from '@reduxjs/toolkit'
import { isAxiosError } from 'axios'
import { api } from '../../../shared/api'
import { getMockDevices, getMockFeed, DEVICES_MOCK } from './mock'
import type { Device } from './types'

interface ThunkState {
  auth: { username: string | null }
  filter: { powerMin: number; powerMax: number }
}

const IS_MOCK = import.meta.env.VITE_MOCK === 'true' || window.location.hostname.endsWith('github.io')

const backendDown = (e: unknown) => isAxiosError(e) && (!e.response || e.response.status >= 500)

export const fetchDevices = createAsyncThunk('devices/fetchDevices', async (_: void, { getState }) => {
  const { auth, filter } = getState() as ThunkState
  if (IS_MOCK) return getMockDevices(filter.powerMin, filter.powerMax)
  try {
    const { data } = await api.api.getDevicesApiDevicesGet({ power_min: filter.powerMin, power_max: filter.powerMax })
    return data as Device[]
  } catch (e) {
    if (auth.username || !backendDown(e)) throw e
    return getMockDevices(filter.powerMin, filter.powerMax)
  }
})

export const fetchFeed = createAsyncThunk(
  'devices/fetchFeed',
  async ({ id, next = false }: { id?: number; next?: boolean }, { getState }) => {
    const { auth } = getState() as ThunkState
    if (IS_MOCK) return getMockFeed(id, next)
    try {
      const { data } = await api.api.getFeedApiDevicesFeedGet({ id_device: id, next })
      return data as Device
    } catch (e) {
      if (auth.username || !backendDown(e)) throw e
      return getMockFeed(id, next)
    }
  },
)

export const fetchDraft = createAsyncThunk('devices/fetchDraft', async () => {
  const { data } = await api.api.getDraftApiDevicesDraftGet()
  return data as Device | null
})

export const createDevice = createAsyncThunk(
  'devices/createDevice',
  async (body: { name: string; image: File; video: File }) => {
    const { data } = await api.api.createDeviceApiDevicesPost(body)
    return data as Device
  },
)

export const publishDevice = createAsyncThunk(
  'devices/publishDevice',
  async ({ id, ...body }: { id: number; power: number; resistance: number; description: string }) => {
    const { data } = await api.api.publishDeviceApiDevicesIdDevicePut(id, body)
    return data as Device
  },
)

export const deleteDevice = createAsyncThunk('devices/deleteDevice', async (id: number) => {
  await api.api.deleteDeviceApiDevicesIdDeviceDelete(id)
  return id
})

export const likeDevice = createAsyncThunk('devices/likeDevice', async ({ id, like }: { id: number; like: number }) => {
  if (IS_MOCK) {
    const device = DEVICES_MOCK.find((d) => d.id_device === id)
    return { like_count: (device?.like_count ?? 0) + like, is_liked: like > 0 ? 1 : 0 }
  }
  const { data } = await api.api.likeDeviceApiDevicesIdDeviceLikesPost(id, { like })
  return data as { like_count: number; is_liked: number }
})

const thunks = [fetchDevices, fetchFeed, fetchDraft, createDevice, publishDevice, deleteDevice, likeDevice] as const

const devicesSlice = createSlice({
  name: 'devices',
  initialState: {
    list: [] as Device[],
    feed: null as Device | null,
    draft: null as Device | null,
    loading: false,
    error: null as string | null,
  },
  reducers: {},
  extraReducers: (builder) =>
    builder
      .addCase(fetchDevices.fulfilled, (state, action) => {
        state.list = action.payload
      })
      .addCase(fetchFeed.fulfilled, (state, action) => {
        state.feed = action.payload
      })
      .addCase(fetchDraft.fulfilled, (state, action) => {
        state.draft = action.payload
      })
      .addCase(createDevice.fulfilled, (state, action) => {
        state.draft = action.payload
      })
      .addCase(publishDevice.fulfilled, (state) => {
        state.draft = null
      })
      .addCase(deleteDevice.fulfilled, (state, action) => {
        state.list = state.list.filter((device) => device.id_device !== action.payload)
      })
      .addCase(likeDevice.fulfilled, (state, action) => {
        if (state.feed) Object.assign(state.feed, action.payload)
      })
      .addMatcher(isPending(...thunks), (state) => {
        state.loading = true
        state.error = null
      })
      .addMatcher(isFulfilled(...thunks), (state) => {
        state.loading = false
      })
      .addMatcher(isRejected(...thunks), (state, action) => {
        state.loading = false
        state.error = action.error.message ?? 'Ошибка запроса'
      }),
})

export const devicesReducer = devicesSlice.reducer
