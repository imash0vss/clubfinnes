import type { Product } from '../types'

export const products: Product[] = [
  { id: 1, title: 'Силовой круг', price: 900, image: 'https://picsum.photos/seed/gym1/600/400', category: 'Силовые' },
  { id: 2, title: 'Тяжёлая атлетика', price: 1200, image: 'https://picsum.photos/seed/gym2/600/400', category: 'Силовые' },
  { id: 3, title: 'Кардио-интервалы', price: 800, image: 'https://picsum.photos/seed/gym3/600/400', category: 'Кардио' },
  { id: 4, title: 'Велотренировка', price: 850, image: 'https://picsum.photos/seed/gym4/600/400', category: 'Кардио' },
  { id: 5, title: 'Утренняя йога', price: 700, image: 'https://picsum.photos/seed/gym5/600/400', category: 'Йога' },
  { id: 6, title: 'Растяжка и дыхание', price: 650, image: 'https://picsum.photos/seed/gym6/600/400', category: 'Йога' },
]
