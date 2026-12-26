"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function LoginPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Здесь будет логика входа
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center p-4 bg-muted/20">
        <Card className="relative w-full max-w-md shadow-md border-2 border-border rounded-sm overflow-hidden pt-0">
          <div className="flex h-2 w-full" aria-hidden="true">
            <span className="flex-1 bg-school-blue" />
            <span className="w-16 bg-school-grey" />
          </div>
          <CardHeader className="space-y-1 pt-6">
            <CardTitle className="text-2xl font-bold text-center">Вход в систему</CardTitle>
            <CardDescription className="text-center">
              Введите свои данные для входа в личный кабинет
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="name@example.com" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Пароль</Label>
                <Input id="password" type="password" required />
              </div>
              <Button className="w-full" type="submit">
                Войти
              </Button>
            </CardContent>
          </form>
          <CardFooter className="flex flex-col gap-2">
            <div className="text-sm text-center text-muted-foreground">
              Нет аккаунта?{" "}
              <Link href="/register" className="text-primary hover:underline">
                Зарегистрироваться
              </Link>
            </div>
            <Link href="/" className="text-sm text-center text-muted-foreground hover:text-foreground">
              Вернуться на главную
            </Link>
          </CardFooter>
        </Card>
      </main>
      <Footer />
    </div>
  )
}
