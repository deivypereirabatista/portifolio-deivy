export type NomeStack =
  | "JavaScript"
  | "TypeScript"
  | "React"
  | "HTML"
  | "CSS"
  | "Node"
  | "Supabase"

export interface Imagem {
  src: string
  alt: string
  width: number
  height: number
}

export interface Projeto {
  titulo: string
  descricao: string
  imagem: Imagem
  stacks: NomeStack[]
  hospedagem: string
  url: string
}

export interface Tecnologia {
  nome: string
  icone: string
}

export interface RedeSocial {
  nome: string
  href: string
  textoExibido: string
}

export interface Perfil {
  nome: string
  primeiroNome: string
  cargo: string
  fraseDestaque: string
  sobre: string[]
  email: string
  numeroWhatsapp: string
  logo: string
  fotoPerfil: Imagem
  fotoTrabalho: Imagem
  redesSociais: RedeSocial[]
}
