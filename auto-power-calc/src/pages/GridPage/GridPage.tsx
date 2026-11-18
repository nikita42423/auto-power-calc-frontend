import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../../app/store'
import { deleteDevice, fetchDevices } from '../../entities/device/model/devicesSlice'
import { DeviceCard } from '../../entities/device/ui/DeviceCard'
import { PowerFilter } from '../../features/PowerFilter/PowerFilter'
import { setPowerMax, setPowerMin } from '../../features/PowerFilter/filterSlice'

export function GridPage() {
  const dispatch = useAppDispatch()
  const { powerMin, powerMax } = useAppSelector((state) => state.filter)
  const devices = useAppSelector((state) => state.devices.list)
  const isAuth = useAppSelector((state) => state.auth.username !== null)

  // фильтр из store уходит в запрос к бэкенду (power_min / power_max)
  useEffect(() => {
    dispatch(fetchDevices())
  }, [dispatch])

  return (
    <div className="content-area">
      <h2>Каталог устройств</h2>
      <PowerFilter
        powerMin={powerMin}
        powerMax={powerMax}
        setPowerMin={(value) => dispatch(setPowerMin(value))}
        setPowerMax={(value) => dispatch(setPowerMax(value))}
        onSubmit={() => dispatch(fetchDevices())}
      />
      <div className="cards">
        {devices.map((device) => (
          <DeviceCard
            key={device.id_device}
            device={device}
            onDelete={isAuth && device.is_creator ? () => dispatch(deleteDevice(device.id_device)) : undefined}
          />
        ))}
      </div>
    </div>
  )
}
