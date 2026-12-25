import Link from "next/link"
import { MapPin, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-sm bg-school-blue text-white font-bold text-lg">
                15
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 -right-1 h-3 w-3 bg-school-grey border-2 border-secondary"
                />
              </div>
              <div>
                <div className="text-sm font-bold">Школа №15</div>
                <div className="text-xs text-muted-foreground">им. А. К. Назадзе</div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 mt-5" aria-hidden="true">
              <span className="h-3 w-8 bg-school-blue" />
              <span className="h-3 w-3 bg-school-grey" />
              <span className="h-3 w-3 bg-card border border-border" />
              <span className="h-3 w-5 bg-school-blue" />
              <span className="h-3 w-3 bg-school-grey" />
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <span className="h-2.5 w-2.5 bg-school-blue inline-block" aria-hidden="true" />
              Навигация
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
                  Главная
                </Link>
              </li>
              <li>
                <Link href="/schedule" className="text-muted-foreground hover:text-primary transition-colors">
                  Расписание уроков
                </Link>
              </li>
              <li>
                <Link href="/menu" className="text-muted-foreground hover:text-primary transition-colors">
                  Меню столовой
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <span className="h-2.5 w-2.5 bg-school-grey inline-block" aria-hidden="true" />
              Контакты
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                <span className="text-muted-foreground">Сухум, ул. Аргун, 5</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary shrink-0" />
                <span className="text-muted-foreground">+7 (940) 921-88-37</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          L.K.
        </div>
      </div>
      <div className="facade-plinth w-full" aria-hidden="true" />
    </footer>
  )
}
