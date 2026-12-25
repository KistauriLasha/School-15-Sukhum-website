"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Moon, Sun, Menu, X } from "lucide-react"

export function Header() {
  const [theme, setTheme] = useState<"light" | "dark">("light")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem("theme") as "light" | "dark" | null
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    const initialTheme = stored || (prefersDark ? "dark" : "light")
    setTheme(initialTheme)
    document.documentElement.classList.toggle("dark", initialTheme === "dark")
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light"
    setTheme(newTheme)
    localStorage.setItem("theme", newTheme)
    document.documentElement.classList.toggle("dark", newTheme === "dark")
  }

  const navItems = [
    { href: "/", label: "Главная" },
    { href: "/schedule", label: "Расписание" },
    { href: "/menu", label: "Меню столовой" },
  ]

  return (
    <header className="sticky top-0 z-50 border-b-2 border-school-blue bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-sm bg-school-blue text-white font-bold text-lg shadow-xs">
              15
              <span
                aria-hidden="true"
                className="absolute -bottom-1 -right-1 h-3 w-3 bg-school-grey border-2 border-background"
              />
            </div>
            <div className="hidden md:block">
              <div className="text-sm font-bold leading-tight text-foreground group-hover:text-primary transition-colors">
                Школа №15
              </div>
              <div className="text-xs text-muted-foreground">им. А. К. Назадзе</div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3.5 py-2 text-sm font-medium text-foreground/80 hover:text-primary hover:bg-secondary rounded-sm transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Переключить тему">
              {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </Button>

            <Link href="/login" className="hidden md:block">
              <Button variant="outline" size="sm" className="border-school-blue text-primary hover:bg-school-blue hover:text-white rounded-sm">
                Войти
              </Button>
            </Link>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Меню"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden border-t border-border py-4">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-foreground/80 hover:text-primary hover:bg-secondary rounded-sm transition-colors px-3 py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/login"
                className="text-sm font-medium text-primary hover:bg-secondary rounded-sm transition-colors px-3 py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Войти
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
