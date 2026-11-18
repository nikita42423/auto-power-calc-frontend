// Поля услуги так, как их отдаёт бэкенд (api/serializers.py + доп. поля списка и ленты)
export interface Device {
  id_device: number
  name: string
  power: number
  resistance: number
  description: string
  image_url: string
  video_url: string
  real_url?: string
  status: 'черновик' | 'опубликован' | 'удален'
  like_count?: number // нет только у черновика
  is_liked?: number // 1 — текущий пользователь лайкнул
  is_creator?: number // 1 — услуга текущего пользователя (можно удалить)
}
