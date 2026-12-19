# Francine Soares — Portfólio

Portfólio pessoal de Francine Soares, Front-End Engineer com 7 anos de experiência em aplicações web e mobile. O conteúdo apresenta projetos, trajetória profissional e estudos em engenharia web e produtos com IA.

Site: [francinesoares.dev](https://francinesoares.dev)

## Stack

- Next.js 16 com App Router
- React 19 e TypeScript
- Tailwind CSS 4
- next-intl para internacionalização
- Lucide para ícones
- Vitest para testes
- Resend para o formulário de contato

## Desenvolvimento local

Requer Node.js 22.12 ou superior.

```bash
npm install
npm run dev
```

O servidor fica disponível em `http://localhost:3000`.

### Scripts

```bash
npm run dev       # desenvolvimento
npm run build     # build de produção
npm run start     # servidor de produção
npm run lint      # ESLint
npm run test      # testes
npm run test:watch
```

### Variáveis de ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```env
NEXT_PUBLIC_SITE_URL=https://francinesoares.dev
NEXT_PUBLIC_GITHUB_URL=https://github.com/francinessoares
NEXT_PUBLIC_LINKEDIN_URL=https://www.linkedin.com/in/francine-soares-5ba112124/
NEXT_PUBLIC_EMAIL=
RESEND_API_KEY=
CONTACT_FROM_EMAIL=
CONTACT_TO_EMAIL=
```

`NEXT_PUBLIC_SITE_URL` é recomendado para URLs canônicas e metadados. `RESEND_API_KEY` é necessário para enviar mensagens; configure `CONTACT_FROM_EMAIL` com um remetente verificado no Resend. `CONTACT_TO_EMAIL` é opcional e, quando omitido, usa o e-mail configurado no site.

## Estrutura

```text
messages/                 # Conteúdo localizado da experiência atual
public/                   # Imagens, fontes e outros assets
src/
├── app/
│   └── [locale]/         # Rotas localizadas do portfólio
├── components/
│   ├── contact/          # Formulário de contato
│   ├── icons/            # Ícones sociais
│   └── portfolio/        # Componentes da experiência atual
├── config/               # Configuração compartilhada do site
├── i18n/                 # Configuração de idiomas e rotas
└── lib/                  # SEO e utilitários
```

## Rotas

| Conteúdo | Português | Inglês |
|---|---|---|
| Início | `/pt` | `/en` |
| Sobre | `/pt/sobre` | `/en/about` |
| Experiência | `/pt/experiencia` | `/en/experience` |
| Projetos | `/pt/projetos` | `/en/projects` |
| Experimentos | `/pt/experimentos` | `/en/experiments` |
| Notas | `/pt/notas` | `/en/notes` |
| Contato | `/pt/contato` | `/en/contact` |

`/` direciona para o idioma padrão, português. As rotas antigas `/servicos`, `/projetos`, `/sobre`, `/contato` e `/stack` redirecionam para as páginas localizadas equivalentes; o formulário de contato está disponível diretamente nas duas versões do site.

## Testes e CI

Execute `npm run lint`, `npm run test` e `npm run build` antes de publicar alterações. O workflow em `.github/workflows/ci.yml` executa essas verificações em pushes e pull requests.
