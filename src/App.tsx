import { useState } from 'react'
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  TextField,
} from './components'

function App() {
  const [dark, setDark] = useState(false)

  const toggleTheme = () => {
    const next = !dark
    document.documentElement.classList.toggle('dark', next)
    setDark(next)
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-8 px-4 py-12">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Design System</h1>
        <Button variant="outline" size="sm" onClick={toggleTheme}>
          {dark ? '라이트 모드' : '다크 모드'}
        </Button>
      </header>

      <section className="flex flex-wrap gap-3">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="danger">Danger</Button>
        <Button loading>Loading</Button>
      </section>

      <section className="flex flex-wrap gap-2">
        <Badge>Neutral</Badge>
        <Badge variant="primary">Primary</Badge>
        <Badge variant="success">Success</Badge>
        <Badge variant="warning">Warning</Badge>
        <Badge variant="danger" appearance="solid">Danger</Badge>
      </section>

      <Card className="max-w-md">
        <CardHeader>
          <CardTitle>로그인</CardTitle>
          <CardDescription>계정 정보를 입력하세요.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <TextField label="이메일" type="email" placeholder="name@example.com" />
          <TextField label="비밀번호" type="password" error="비밀번호가 일치하지 않습니다." />
        </CardContent>
        <CardFooter>
          <Button className="w-full">로그인</Button>
        </CardFooter>
      </Card>
    </main>
  )
}

export default App
