import { Card } from "@/components/ui/card"

export function About() {
  return (
    <section className="py-24 bg-background border-b border-border">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <div className="flex items-center gap-2 mb-5" aria-hidden="true">
              <span className="h-3.5 w-3.5 bg-school-blue" />
              <span className="h-3.5 w-3.5 bg-school-grey" />
              <span className="h-3.5 w-10 bg-school-blue/20 border border-school-blue/40" />
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-8 text-balance">
              В честь кого названа наша школа
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed border-l-4 border-school-blue pl-5">
              <p>
                Школа носит имя героя Великой Отечественной войны Александры Константиновны Назадзе. Александра
                Константиновна Назадзе (1913—1941) — советский офицер, участница Великой Отечественной войны, политрук
                3-й пулемётной роты 1151-го стрелкового полка 343-й стрелковой дивизии 56-й армии.
              </p>
              <p>
                21 ноября 1941 года в ходе Ростовской операции передовой отряд дивизии захватил плацдарм в станице
                Нижне-Гниловской (ныне в черте Железнодорожного района Ростова-на-Дону). Когда командир был убит, а она
                сама — ранена, не покинула поле боя и вела бойцов в атаку. Погибла в ходе штурма станицы. В её честь на
                первом этаже школы стоит бюст героя.
              </p>
            </div>
          </div>
          <div className="relative">
            {/* Архитектурная рамка с синим и серым квадратами */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -top-4 -left-4 w-24 h-24 bg-school-grey/60"
            />
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -bottom-4 -right-4 w-28 h-28 bg-school-blue"
            />
            <Card className="relative overflow-hidden rounded-sm shadow-lg border-2 border-border p-0">
              <img src="/Aleksandra_Nozadze.jpg" alt="А. К. Назадзе" className="w-full h-auto object-cover" />
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
