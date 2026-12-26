import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MenuList } from "@/components/menu-list"
import { UtensilsCrossed } from "lucide-react"

export default function MenuPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="relative overflow-hidden bg-background text-foreground border-b border-border">
          <div aria-hidden="true" className="hidden sm:flex absolute left-0 top-0 bottom-[10px]">
            <div className="w-6 md:w-10 bg-school-blue" />
            <div className="flex flex-col justify-between p-2">
              <div className="w-8 h-8 bg-school-grey/80" />
              <div className="w-8 h-8 bg-school-blue/25 border border-school-blue/40" />
            </div>
          </div>
          <div aria-hidden="true" className="hidden sm:flex absolute right-0 top-0 bottom-[10px]">
            <div className="flex flex-col justify-between p-2">
              <div className="w-8 h-8 bg-school-blue/25 border border-school-blue/40" />
              <div className="w-8 h-8 bg-school-grey/80" />
            </div>
            <div className="w-6 md:w-10 bg-school-blue" />
          </div>

          <div className="container relative mx-auto px-4 py-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="p-2.5 bg-school-blue text-white rounded-sm">
                <UtensilsCrossed className="h-7 w-7" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold">Меню школьной столовой</h1>
            </div>
            <p className="text-center text-muted-foreground max-w-2xl mx-auto">
              Вкусное и полезное питание для наших учеников. Все блюда готовятся из свежих продуктов
            </p>
          </div>
          <div className="facade-plinth w-full" aria-hidden="true" />
        </section>

        <section className="py-12">
          <div className="container mx-auto px-4">
            <MenuList />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
