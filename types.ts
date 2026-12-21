export type ProductCategory = 'Силовые' | 'Кардио' | 'Йога'
export type CategoryFilter = 'Все' | ProductCategory

export interface Product {
  id: number
  title: string
  price: number
  image: string
  category: ProductCategory
}

export interface User {
  name: string
  email: string
  password: string
}
