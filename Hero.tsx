import Button from './Button'

export default function Hero() {
  return (
    <section className="bg-pool text-white">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-14 md:py-20">
        <h1 className="max-w-2xl text-4xl font-extrabold leading-tight md:text-6xl">
          Тренируйтесь в своём ритме
        </h1>
        <p className="max-w-xl text-lg text-white/85">
          Силовые, кардио и йога в одном клубе. Выберите занятие и запишитесь за минуту.
        </p>
        <div>
          <a href="#catalog">
            <Button>Выбрать занятие</Button>
          </a>
        </div>
      </div>
    </section>
  )
}
