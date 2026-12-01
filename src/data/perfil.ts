import type { Perfil } from "../types/portfolio"

export const perfil: Perfil = {
  nome: "Deivy Batista",
  primeiroNome: "Deivy",
  cargo: "Desenvolvedor Web",
  fraseDestaque: "Construindo soluções modernas, funcionais e com foco em boas experiências.",
  sobre: [
    "Sou desenvolvedor web apaixonado por transformar ideias em sistemas funcionais, organizados e fáceis de usar. Trabalho com interfaces, integração entre front-end e back-end, bancos de dados e publicação de aplicações, sempre buscando soluções que resolvam problemas reais.",
    "Atualmente, cursando pós-graduação em Análise e Desenvolvimento de Sistemas, aprofundo meus conhecimentos em arquitetura de software, modelagem, banco de dados e boas práticas de engenharia. Aplico o que aprendo nos meus projetos, o que me permite evoluir continuamente e entregar códigos cada vez mais sólidos e sustentáveis.",
  ],
  email: "deivy.pessoal@gmail.com",
  numeroWhatsapp: "5562996883636",
  logo: "/images/minha-logo-otimizada.png",
  fotoPerfil: {
    src: "/images/minha-imagem.png",
    alt: "Foto de Deivy Batista, desenvolvedor web",
    width: 1086,
    height: 1448,
  },
  fotoTrabalho: {
    src: "/images/minha-imagem-no-computador.png",
    alt: "Deivy Batista trabalhando no computador",
    width: 1536,
    height: 1024,
  },
  redesSociais: [
    {
      nome: "GitHub",
      href: "https://github.com/deivypereirabatista",
      textoExibido: "github.com/deivypereirabatista",
    },
    {
      nome: "LinkedIn",
      href: "https://www.linkedin.com/in/deivy-batista/",
      textoExibido: "in/deivy-batista",
    },
    {
      nome: "E-mail",
      href: "mailto:deivy.pessoal@gmail.com",
      textoExibido: "deivy.pessoal@gmail.com",
    },
  ],
}
