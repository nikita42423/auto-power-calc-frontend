import { Button, Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import type { Device } from '../model/types'
import { s3 } from '../../../shared/api'
import defaultImage from '../../../shared/assets/default.png'

interface Props {
  device: Device
  onDelete?: () => void // есть только у услуг текущего пользователя
}

export function DeviceCard({ device, onDelete }: Props) {
  return (
    <Link to={`/feed/${device.id_device}`}>
      <Card className="device-card">
        <div className="card-head">
          <Card.Img src={device.image_url ? s3(device.image_url) : defaultImage} alt={device.name} className="card-image" />
        </div>
        <Card.Body className="device-card-body">
          <Card.Title className="description-title">
            {device.power} Вт | {device.resistance} Ом
          </Card.Title>
          <Card.Text>{device.name}</Card.Text>
          <div className="like-delete">
            <span className="btn-like">👍{device.like_count}</span>
            {onDelete && (
              <Button
                className="btn-accent btn-delete"
                onClick={(e) => {
                  e.preventDefault() // не переходить по ссылке карточки
                  onDelete()
                }}
              >
                Удалить
              </Button>
            )}
          </div>
        </Card.Body>
      </Card>
    </Link>
  )
}
