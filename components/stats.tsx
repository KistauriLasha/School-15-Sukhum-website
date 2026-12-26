import { Users, UserCheck } from "lucide-react"

export function Stats() {
  const stats = [
    {
      icon: UserCheck,
      value: "50+",
      label: "Квалифицированных учителей",
      accent: "blue" as const,
    },
    {
      icon: Users,
      value: "800+",
      label: "Учеников",
      accent: "grey" as const,
    },
  ]

  return (
    <section className="py-16 bg-secondary/50 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row justify-center items-stretch gap-6 sm:gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            const isBlue = stat.accent === "blue"
            return (
              <div
                key={index}
                className="relative bg-card border border-border rounded-sm p-8 text-center shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 w-full max-w-[300px] overflow-hidden"
              >
                {/* Верхняя цветная полоса в стиле фасада */}
                <div
                  aria-hidden="true"
                  className={`absolute top-0 left-0 right-0 h-2 ${
                    isBlue ? "bg-school-blue" : "bg-school-grey"
                  }`}
                />
                {/* Угловой декоративный квадрат */}
                <div
                  aria-hidden="true"
                  className={`absolute bottom-0 right-0 h-6 w-6 ${
                    isBlue ? "bg-school-grey/50" : "bg-school-blue/90"
                  }`}
                />
                <div
                  className={`mb-4 mt-2 inline-flex items-center justify-center rounded-sm p-3 ${
                    isBlue
                      ? "bg-school-blue text-white"
                      : "bg-secondary text-school-blue border border-school-grey/60"
                  }`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <div className="mb-1 text-4xl font-bold text-foreground">{stat.value}</div>
                <div className="text-sm font-medium text-muted-foreground text-balance">{stat.label}</div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
