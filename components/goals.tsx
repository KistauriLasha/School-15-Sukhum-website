import { BookOpen, History, Lightbulb } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function Goals() {
  const goals = [
    {
      icon: BookOpen,
      text: "Дать прочные и актуальные знания, необходимые для успешного поступления в вузы и самореализации в современном мире.",
      title: "Качественное образование",
      variant: "blue" as const,
    },
    {
      icon: History,
      text: "Воспитать ответственных граждан, уважающих историю, культуру и традиции нашей страны.",
      title: "Патриотическое воспитание",
      variant: "grey" as const,
    },
    {
      icon: Lightbulb,
      text: "Раскрыть потенциал каждого ребёнка через индивидуальный подход, внеклассную деятельность и проектную работу.",
      title: "Развитие талантов",
      variant: "blue" as const,
    },
  ]

  return (
    <section className="py-24 bg-secondary/40 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 mb-4" aria-hidden="true">
            <span className="h-3 w-3 bg-school-blue" />
            <span className="h-3 w-3 bg-school-grey" />
            <span className="h-3 w-3 bg-school-blue" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">НАША ЦЕЛЬ</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Создание комфортной и мотивирующей среды для всестороннего развития личности
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {goals.map((goal, index) => {
            const Icon = goal.icon
            const isBlue = goal.variant === "blue"
            return (
              <Card
                key={index}
                className="relative overflow-hidden rounded-sm border border-border shadow-xs bg-card py-0"
              >
                <div
                  aria-hidden="true"
                  className={`h-2.5 w-full ${isBlue ? "bg-school-blue" : "bg-school-grey"}`}
                />
                <CardContent className="p-8">
                  <div className="mb-6 flex items-center justify-between">
                    <div
                      className={`inline-flex items-center justify-center rounded-sm p-3.5 ${
                        isBlue
                          ? "bg-school-blue text-white"
                          : "bg-school-grey/35 text-school-blue border border-school-grey/60"
                      }`}
                    >
                      <Icon className="h-7 w-7" />
                    </div>
                    <div className="flex gap-1" aria-hidden="true">
                      <span className={`h-3 w-3 ${isBlue ? "bg-school-grey" : "bg-school-blue"}`} />
                      <span className="h-3 w-3 bg-secondary border border-border" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{goal.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{goal.text}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
