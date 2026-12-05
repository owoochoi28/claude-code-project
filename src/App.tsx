import { Button } from './components/Button/Button'

function App() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-slate-50">
      <h1 className="text-3xl font-bold text-slate-900">Vite + React + Tailwind</h1>
      <Button label="Hello" onClick={() => alert('clicked')} />
    </main>
  )
}

export default App
