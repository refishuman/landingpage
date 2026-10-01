import type { ReactNode } from 'react'

type PageHeroProps = {
  title: ReactNode
  description: string
  image: string
  imageAlt: string
  quiz?: boolean
}

export default function PageHero({ title, description, image, imageAlt, quiz = false }: PageHeroProps) {
  return (
    <section className="flex w-full flex-col bg-surface lg:min-h-50 lg:flex-row">
      <div className="flex flex-col justify-around gap-4 px-4 py-8 sm:px-6 sm:py-10 lg:w-[48%] lg:px-8 xl:w-[43%]">
        <h1 className="font-(family-name:--font-heading) text-[2.8rem] font-bold leading-[0.95] text-text sm:text-[3rem] lg:text-[clamp(2.8rem,4vw,3.6rem)]">
          {title}
        </h1>
        <p className="max-w-xl text-base sm:text-[1.2rem]">{description}</p>
      </div>
      <div className="relative h-48 shrink-0 overflow-hidden bg-(image:--bg-img) bg-cover bg-center bg-no-repeat sm:h-52 lg:h-auto lg:flex-1 lg:bg-right lg:[--fade-amount:40%] lg:mask-[linear-gradient(to_right,transparent,black_var(--fade-amount),black_100%)]">
        <img
          src={image}
          alt={imageAlt}
          className={quiz
            ? 'absolute -bottom-11 left-1/2 h-60 w-auto max-w-[90%] -translate-x-1/2 object-contain lg:left-[72%]'
            : 'absolute bottom-0 left-1/2 h-47 w-auto max-w-[90%] -translate-x-1/2 object-contain sm:h-51 lg:left-[72%] lg:h-48 lg:max-w-[55%]'}
        />
      </div>
    </section>
  )
}
