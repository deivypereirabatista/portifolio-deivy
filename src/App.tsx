import { Container } from "./components/ui/Container"
import { perfil } from "./data/perfil"
import { projetos } from "./data/projetos"

export function App() {
  return (
    <main className="min-h-screen py-20">
      <Container className="space-y-6">
        <span className="inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold tracking-wider text-blue-400 uppercase">
          Portfólio v2 · Em construção
        </span>

        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          {perfil.nome}
        </h1>

        <p className="max-w-xl text-base text-slate-400 sm:text-lg">
          {perfil.fraseDestaque}
        </p>

        <p className="text-sm text-slate-500">
          Base pronta com React, TypeScript e Tailwind CSS v4 · {projetos.length} projetos carregados.
        </p>
      </Container>
    </main>
  )
}

export default App
