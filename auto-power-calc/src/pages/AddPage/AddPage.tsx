import { useEffect, useState, type FormEvent } from 'react'
import { Alert, Button, Form } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../app/store'
import { createDevice, fetchDraft, publishDevice } from '../../entities/device/model/devicesSlice'
import { s3 } from '../../shared/api'
import defaultImage from '../../shared/assets/default.png'

// Добавление услуги в два шага, как на бэкенде: «Далее» создаёт черновик, «Опубликовать» публикует его
export function AddPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const draft = useAppSelector((state) => state.devices.draft)
  const error = useAppSelector((state) => state.devices.error)
  const [preview, setPreview] = useState<string>()

  useEffect(() => {
    dispatch(fetchDraft())
  }, [dispatch])

  const handleCreate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    dispatch(
      createDevice({
        name: String(form.get('name')),
        image: form.get('image') as File,
        video: form.get('video') as File,
      }),
    )
  }

  const handlePublish = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    dispatch(
      publishDevice({
        id: draft!.id_device,
        power: Number(form.get('power')),
        resistance: Number(form.get('resistance')),
        description: String(form.get('description')),
      }),
    )
      .unwrap()
      .then((device) => navigate(`/feed/${device.id_device}`))
  }

  return (
    <div className="content-area">
      <h2>Новое устройство</h2>
      <img className="add-preview" src={preview ?? (draft ? s3(draft.image_url) : defaultImage)} alt="Изображение услуги" />
      {error && <Alert variant="danger">{error}</Alert>}
      {draft ? (
        <Form key="publish" className="add-form" onSubmit={handlePublish}>
          <p className="description-title">{draft.name}</p>
          <Form.Control name="power" type="number" step="any" placeholder="Мощность (Вт)" required />
          <Form.Control name="resistance" type="number" step="any" placeholder="Сопротивление (Ом)" required />
          <Form.Control name="description" as="textarea" rows={4} placeholder="Описание" required />
          <Button type="submit" className="btn-accent add-btn">
            Опубликовать
          </Button>
        </Form>
      ) : (
        <Form key="create" className="add-form" onSubmit={handleCreate}>
          <Form.Label>Изображение</Form.Label>
          <Form.Control
            name="image"
            type="file"
            accept="image/*"
            required
            onChange={(e) => {
              const file = (e.target as HTMLInputElement).files?.[0]
              setPreview(file && URL.createObjectURL(file))
            }}
          />
          <Form.Label>Видео</Form.Label>
          <Form.Control name="video" type="file" accept="video/*" required />
          <Form.Control name="name" placeholder="Название устройства" required />
          <Button type="submit" className="btn-accent add-btn">
            Далее
          </Button>
        </Form>
      )}
    </div>
  )
}
