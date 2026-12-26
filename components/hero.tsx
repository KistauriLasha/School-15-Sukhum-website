export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background text-foreground border-b border-border">
      {/* Фоновый снимок фасада с мягким белым перекрытием */}
      <div className="absolute inset-0 bg-[url('/---------------.jpg')] opacity-[0.07] dark:opacity-[0.12] bg-cover bg-center" />

      {/* Левый архитектурный блок фасада: чередование синих и серых квадратов и полос */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:flex absolute left-0 top-0 bottom-[10px] items-stretch"
      >
        <div className="w-6 md:w-10 lg:w-14 bg-school-blue" />
        <div className="flex flex-col justify-between py-6 px-3 md:px-4 gap-4">
          <div className="w-10 h-14 md:w-14 md:h-20 bg-school-grey/80" />
          <div className="w-10 h-10 md:w-14 md:h-14 bg-background border-2 border-school-grey/60" />
          <div className="w-10 h-14 md:w-14 md:h-20 bg-school-blue/90" />
        </div>
        <div className="hidden lg:flex flex-col justify-center gap-5 py-8">
          <div className="w-12 h-12 bg-school-blue/15 border border-school-blue/30" />
          <div className="w-12 h-24 bg-school-grey/50" />
          <div className="w-12 h-12 bg-school-blue" />
        </div>
      </div>

      {/* Правый архитектурный блок фасада */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:flex absolute right-0 top-0 bottom-[10px] items-stretch"
      >
        <div className="hidden lg:flex flex-col justify-center gap-5 py-8">
          <div className="w-12 h-12 bg-school-blue" />
          <div className="w-12 h-24 bg-school-grey/50" />
          <div className="w-12 h-12 bg-school-blue/15 border border-school-blue/30" />
        </div>
        <div className="flex flex-col justify-between py-6 px-3 md:px-4 gap-4">
          <div className="w-10 h-14 md:w-14 md:h-20 bg-school-blue/90" />
          <div className="w-10 h-10 md:w-14 md:h-14 bg-background border-2 border-school-grey/60" />
          <div className="w-10 h-14 md:w-14 md:h-20 bg-school-grey/80" />
        </div>
        <div className="w-6 md:w-10 lg:w-14 bg-school-blue" />
      </div>

      {/* Верхняя мобильная полоска с ритмом квадратов */}
      <div aria-hidden="true" className="relative flex sm:hidden h-3 w-full">
        <div className="flex-1 bg-school-blue" />
        <div className="w-12 bg-school-grey" />
        <div className="w-8 bg-background" />
        <div className="flex-1 bg-school-blue" />
        <div className="w-12 bg-school-grey" />
      </div>

      <div className="container relative mx-auto px-6 py-24 md:py-36">
        <div className="mx-auto max-w-3xl text-center">
          {/* Фирменный архитектурный знак в цветах школы */}
          <div className="mb-8 inline-flex items-center gap-3 px-4 py-2 bg-secondary/90 border border-border">
            <span className="inline-flex gap-1" aria-hidden="true">
              <span className="h-3 w-3 bg-school-blue" />
              <span className="h-3 w-3 bg-school-grey" />
              <span className="h-3 w-3 bg-school-blue" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-widest text-foreground/80">
              г. Сухум · ул. Аргун, 5
            </span>
          </div>

          <h1 className="mb-6 text-4xl font-bold leading-tight sm:text-5xl md:text-7xl tracking-tight text-balance">
            <span className="text-school-blue">Школа №15</span> имени А. К. Назадзе
          </h1>

          {/* Разделительная полоса в стиле фасада */}
          <div className="mx-auto mb-8 flex w-40 h-1.5" aria-hidden="true">
            <span className="flex-1 bg-school-blue" />
            <span className="w-8 bg-school-grey" />
            <span className="w-6 bg-school-blue/40" />
          </div>

          <p className="mb-4 text-lg md:text-xl text-muted-foreground leading-relaxed text-balance max-w-2xl mx-auto">
            Мы рады приветствовать вас на сайте Средней школы №15 имени Александры Константиновны Назадзе. Наша школа – это не просто образовательное учреждение, это дружная семья с богатой историей.
          </p>
        </div>
      </div>

      {/* Синий цоколь фасада */}
      <div className="facade-plinth relative w-full" aria-hidden="true" />
    </section>
  )
}
