import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../app/store'
import { fetchFeed, likeDevice } from '../../entities/device/model/devicesSlice'
import { s3 } from '../../shared/api'
import defaultVideo from '../../shared/assets/default.mp4'

export function FeedPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const device = useAppSelector((state) => state.devices.feed)
  const isAuth = useAppSelector((state) => state.auth.username !== null)

  useEffect(() => {
    // нет такой опубликованной услуги — переходим на «Плитку»
    dispatch(fetchFeed({ id: id === undefined ? undefined : Number(id) }))
      .unwrap()
      .catch(() => navigate('/grid'))
  }, [id, dispatch, navigate])

  if (!device) {
    return <div className="content-area" />
  }

  const handleNext = () =>
    dispatch(fetchFeed({ id: device.id_device, next: true }))
      .unwrap()
      .then((next) => navigate(`/feed/${next.id_device}`))

  const handleLike = () => dispatch(likeDevice({ id: device.id_device, like: device.is_liked ? 0 : 1 }))

  const videoSrc = device.video_url ? s3(device.video_url) : defaultVideo

  return (
    <div className="content-area feed-area">
      <video key={videoSrc} className="video-layout" src={videoSrc} autoPlay loop muted playsInline />
      <div className="info-overlay">
        <div className="info-side">
          <p className="description-text">
            Мощность {device.power} Вт<br />
            Сопротивление {device.resistance} Ом
          </p>
          <div className="like-next">
            {/* лайк доступен только пользователю, гость видит только число */}
            <button type="button" className="btn-like-next" disabled={!isAuth} onClick={handleLike}>
              {device.is_liked ? '❤️' : '👍'}
              <br />
              {device.like_count}
            </button>
            <button type="button" className="btn-like-next" onClick={handleNext}>
              ➜
            </button>
          </div>
        </div>
        <div className="description-text">
          <p className="description-title">{device.name}</p>
          <p className="line-clamp-2">{device.description}</p>
          <p>Еще</p>
        </div>
      </div>
    </div>
  )
}
