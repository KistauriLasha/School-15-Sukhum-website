import { MapPin } from "lucide-react"

export function SchoolMap() {
  return (
    <section className="py-20 bg-secondary/40">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 mb-3" aria-hidden="true">
            <span className="h-3 w-3 bg-school-grey" />
            <span className="h-3 w-8 bg-school-blue" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Наше местоположение</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto flex items-center justify-center gap-2">
            <MapPin className="h-5 w-5 text-school-blue" />
            Сухум, ул. Аргун, 5
          </p>
        </div>

        <div className="rounded-sm overflow-hidden shadow-md border-2 border-border bg-card">
          <div className="flex h-2.5 w-full" aria-hidden="true">
            <span className="flex-1 bg-school-blue" />
            <span className="w-24 bg-school-grey" />
            <span className="w-16 bg-card" />
            <span className="w-28 bg-school-blue" />
            <span className="w-20 bg-school-grey" />
          </div>
          <div className="h-[450px] relative bg-muted">
            <iframe
              src="https://yandex.ru/map-widget/v1/?ll=40.971980%2C43.015488&z=17&mode=search&ol=biz&oid=88296569640"
              width="100%"
              height="100%"
              frameBorder="0"
              allowFullScreen={true}
              className="absolute inset-0"
              title="Яндекс Карта — Школа №15"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  )
}
