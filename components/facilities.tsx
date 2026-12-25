import { Card, CardContent } from "@/components/ui/card"
import { Dumbbell } from "lucide-react"

export function Facilities() {
  const facilities = [
    {
      icon: Dumbbell,
      title: "Спортивная площадка",
      description:
        "Современная спортплощадка, созданная РосАтомом, благодаря которой дети с удовольствием проводят уроки физкультуры и досуг на переменах",
      image: "/sports-ground.jpg",
    },
  ]

  return (
    <section className="py-20 bg-background border-b border-border">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 mb-3" aria-hidden="true">
            <span className="h-3 w-8 bg-school-blue" />
            <span className="h-3 w-3 bg-school-grey" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold">Инфраструктура</h2>
        </div>

        <div className="flex justify-center">
          {facilities.map((facility, index) => {
            const Icon = facility.icon
            return (
              <div key={index} className="relative max-w-xl w-full">
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -top-3 -right-3 w-16 h-16 bg-school-blue"
                />
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -bottom-3 -left-3 w-20 h-20 bg-school-grey/70"
                />
                <Card className="relative overflow-hidden rounded-sm border-2 border-border hover:shadow-lg transition-shadow w-full py-0">
                  <div className="aspect-video relative bg-muted">
                    <img
                      src={facility.image || "/placeholder.svg"}
                      alt={facility.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex h-2 w-full" aria-hidden="true">
                    <span className="flex-1 bg-school-blue" />
                    <span className="w-20 bg-school-grey" />
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="rounded-sm bg-school-blue p-3 shrink-0 text-white">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-2">{facility.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{facility.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
