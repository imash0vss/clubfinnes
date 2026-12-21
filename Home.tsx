import { useState } from 'react'
import Hero from '../components/Hero'
import Card from '../components/Card'
import SearchBar from '../components/SearchBar'
import { products } from '../data/products'
import type { CategoryFilter } from '../types'

interface HomeProps {
  enrolled: number[]
  onEnroll: (id: number) => void
}

const categories: CategoryFilter[] = ['Все', 'Силовые', 'Кардио', 'Йога']

export default function Home({ enrolled, onEnroll }: HomeProps) {
  const [search, setSearch] = useState<string>('')
  const [category, setCategory] = useState<CategoryFilter>('Все')

  const filtered = products.filter(
    (p) =>
      (category === 'Все' || p.category === category) &&
      p.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
      <Hero />
      <section id="catalog" className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-3xl font-extrabold">Занятия</h2>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <SearchBar value={search} onChange={setSearch} />
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`rounded-md border px-3 py-1 font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  category === c
                    ? 'border-pool bg-pool text-white'
                    : 'border-line bg-white hover:border-pool'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="mt-8">Ничего не найдено. Измените запрос или выберите другую категорию.</p>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <Card key={p.id} product={p} onAdd={onEnroll} disabled={enrolled.includes(p.id)} />
            ))}
          </div>
        )}
      </section>
    </>
  )
}
