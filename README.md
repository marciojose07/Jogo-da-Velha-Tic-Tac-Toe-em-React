# Jogo da Velha (Tic-Tac-Toe) em React

Aplicação web do clássico jogo da velha para dois jogadores, desenvolvida em React como atividade avaliativa da disciplina **Frontend Frameworks**. O jogo alterna entre X e O, identifica vitória (linhas, colunas e diagonais) e empate, bloqueia jogadas inválidas e permite iniciar uma nova partida a qualquer momento.

## Tecnologias utilizadas

- React
- JavaScript
- JSX
- CSS
- Vite

## Pré-requisitos

- [Node.js](https://nodejs.org/) (versão LTS recomendada)
- npm (instalado junto com o Node.js)
- Git

## Como executar

```bash
# Clonar o repositório
git clone https://github.com/marciojose07/Jogo-da-Velha-Tic-Tac-Toe-em-React.git

# Entrar na pasta do projeto
cd tic-tac-toe-react

# Instalar as dependências
npm install

# Iniciar a aplicação
npm run dev
```

Depois, abra no navegador o endereço exibido no terminal (normalmente `http://localhost:5173`).

## Estrutura do projeto

```
src/
├── components/
│   ├── Board/    # Estado do jogo e regras
│   └── Square/   # Casa individual (valor e clique via props)
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Funcionalidades

- Tabuleiro 3x3 com casas inicialmente vazias
- X inicia e os jogadores se alternam
- Indicação do próximo jogador
- Casas ocupadas não podem ser sobrescritas
- Detecção das 8 combinações de vitória
- Detecção de empate
- Bloqueio de jogadas após o fim da partida
- Botão **Novo Jogo** para reiniciar

## Autor

Marcio Jose Da Silva Morais Junior 01813696