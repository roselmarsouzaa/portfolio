# Roselmar de Souza — Portfólio

Portfólio pessoal desenvolvido para apresentar minha trajetória, tecnologias e projetos como Desenvolvedor Front-end. Construído inteiramente com **HTML5, CSS3 e JavaScript puro** (Vanilla JS) — sem frameworks, sem dependências externas de build, sem bibliotecas de terceiros.

🔗 **Demo:** abra o arquivo `index.html` diretamente no navegador (veja [Como executar](#-como-executar)).

---

## 📋 Descrição

Um site de página única (*single page*) com tema escuro, animações suaves e foco em performance e acessibilidade. O objetivo é apresentar quem eu sou, minhas habilidades técnicas, meus projetos e formas de contato de maneira profissional e visualmente moderna.

Seções do site:

- **Hero** — Apresentação com efeito de digitação, partículas animadas em Canvas e ilustração.
- **Sobre** — Um pouco sobre mim e minha jornada.
- **Tecnologias** — Cards com as ferramentas que utilizo no dia a dia.
- **Projetos** — Seis projetos (fictícios) que demonstram aplicação prática das tecnologias.
- **Trajetória** — Linha do tempo da minha evolução em 2024.
- **Estatísticas** — Contadores animados com números-chave.
- **Chamada para ação** — Convite direto para contato.
- **Contato** — Cartões para GitHub, LinkedIn, e-mail e WhatsApp.

---

## 🛠️ Tecnologias

| Tecnologia | Uso no projeto |
|---|---|
| **HTML5** | Marcação semântica (`header`, `nav`, `main`, `section`, `article`, `footer`) |
| **CSS3** | Variáveis (design tokens), Flexbox, Grid, animações e responsividade |
| **JavaScript (Vanilla)** | Interações, scroll reveal, efeito de digitação, contadores, partículas em Canvas |

Nenhuma biblioteca externa (React, Vue, Angular, jQuery etc.) foi utilizada — apenas a fonte **Inter**, carregada via Google Fonts.

---

## ▶️ Como executar

Este projeto **não precisa de instalação, build ou servidor**. Basta:

1. Baixar ou clonar este repositório.
2. Abrir o arquivo `index.html` em qualquer navegador moderno (Chrome, Firefox, Edge, Safari).

```bash
git clone https://github.com/seu-usuario/portfolio.git
cd portfolio
# Abra o index.html no navegador (duplo clique ou arraste para a janela do navegador)
```

Opcionalmente, para uma melhor experiência de desenvolvimento (live reload), você pode servir a pasta com qualquer servidor estático, por exemplo:

```bash
npx serve .
# ou
python3 -m http.server 8080
```

---

## 📁 Estrutura do projeto

```
/
│
├── index.html                 # Página principal
│
├── assets/
│   ├── css/
│   │   ├── style.css          # Design tokens, reset e componentes
│   │   ├── responsive.css     # Breakpoints (tablet e mobile)
│   │   └── animations.css     # Keyframes globais
│   │
│   ├── js/
│   │   ├── main.js            # Navbar, menu mobile, ripple, cursor customizado
│   │   └── animations.js      # Scroll reveal, digitação, contadores, partículas
│   │
│   ├── images/                # Ilustrações e miniaturas (SVG)
│   ├── icons/                 # Ícones de tecnologias e redes sociais (SVG)
│   └── fonts/                 # Reservado para fontes locais (fallback)
│
├── favicon.svg                 # Favicon do site
├── README.md                   # Este arquivo
└── LICENSE                     # Licença MIT
```

---

## 🖼️ Screenshot

> Adicione aqui uma captura de tela do site após publicá-lo, por exemplo:
>
> `![Preview do portfólio](assets/images/preview.png)`

---

## ✅ Boas práticas aplicadas

- HTML semântico e acessível (`aria-label`, foco visível, `skip link`, texto alternativo em imagens).
- Suporte a `prefers-reduced-motion` para respeitar preferências de acessibilidade.
- Meta tags de SEO e Open Graph para melhor compartilhamento em redes sociais.
- `loading="lazy"` em imagens fora da primeira dobra.
- CSS organizado por seções com variáveis reutilizáveis (design tokens).
- JavaScript modularizado em arquivos com responsabilidades separadas.

---

## 📬 Contato

- **GitHub:** [github.com/seu-usuario](https://github.com/seu-usuario)
- **LinkedIn:** [linkedin.com/in/seu-usuario](https://linkedin.com/in/seu-usuario)
- **E-mail:** seuemail@exemplo.com

---

## 📄 Licença

Este projeto está sob a licença MIT — sinta-se à vontade para usá-lo como referência ou base para o seu próprio portfólio, com os devidos créditos.
