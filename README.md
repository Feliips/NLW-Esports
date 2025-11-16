# 🎮 Esports NLW - Assistente de Meta para Jogos

<div align="center">
  <img src="./assets/logo.png" alt="Logo Esports NLW" width="200" />
  <h3>Sua IA especialista em estratégias de jogos competitivos</h3>
</div>

---

## 📊 Badges

![Status](https://img.shields.io/badge/Status-Completo-brightgreen?style=flat-square)
![Version](https://img.shields.io/badge/Version-1.0.0-blue?style=flat-square)
![License](https://img.shields.io/badge/Licença-Sem%20Licença-lightgrey?style=flat-square)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Google Gemini API](https://img.shields.io/badge/Google%20Gemini-API-red?style=flat-square)

---

## 📑 Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [Status do Projeto](#-status-do-projeto)
- [Funcionalidades e Demonstração](#-funcionalidades-e-demonstração)
- [Como Obter a Chave da API Gemini](#-como-obter-a-chave-da-api-gemini)
- [Como Usar](#-como-usar)
- [Acesso ao Projeto](#-acesso-ao-projeto)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Pessoas Desenvolvedoras](#-pessoas-desenvolvedoras)
- [Licença](#-licença)

---

## 📝 Sobre o Projeto

O **Esports NLW** é um assistente de inteligência artificial especializado em estratégias de jogos competitivos, desenvolvido como parte da **imersão NLW Agents da Rocketseat** para iniciantes em programação.

### Objetivo Principal

Ajudar jogadores iniciantes a esclarecer dúvidas sobre estratégias, builds, táticas e meta atual de diversos jogos competitivos, fornecendo respostas objetivas e atualizadas com base no patch atual.

### Público-Alvo

- Jogadores iniciantes em games competitivos
- Pessoas começando a aprender programação
- Entusiastas de esports que querem melhorar suas estratégias

---

## ✅ Status do Projeto

**Status: COMPLETO E PRONTO PARA USO**

O projeto está 100% funcional e pronto para download e testes. Qualquer pessoa pode clonar o repositório e começar a usar imediatamente com sua própria chave de API Gemini.

---

## 🎯 Funcionalidades e Demonstração

### Funcionalidades Principais

1. **Seleção de Jogos** - Escolha entre 12 jogos populares:

   - Valorant
   - Free Fire
   - CS:GO
   - Call of Duty
   - League of Legends
   - Dota 2
   - Fortnite
   - Apex Legends
   - Overwatch
   - PUBG
   - Rainbow Six
   - Fifa

2. **IA Especializada** - A inteligência artificial está treinada para cada jogo individualmente, fornecendo respostas contextualizadas

3. **Perguntas Livres** - Faça qualquer pergunta sobre o jogo selecionado:

   - Estratégias e táticas
   - Builds e personagens/agentes
   - Meta competitivo
   - Dicas de gameplay
   - E muito mais!

4. **Respostas em Markdown** - As respostas são formatadas em Markdown para melhor legibilidade

5. **Interface Responsiva** - Funciona perfeitamente em navegadores desktop, tablet e mobile

### 📸 Demonstração da Aplicação

![Tela Principal da Aplicação](./assets/image.png)

**Fluxo de Uso:**

1. Insira sua chave de API Gemini no campo de entrada
2. Selecione o jogo sobre o qual deseja fazer perguntas
3. Digite sua pergunta no campo de texto
4. Clique em "PERGUNTAR"
5. Aguarde a resposta da IA (tempo padrão de geração de texto do Gemini)
6. Leia a resposta formatada e aprenda com os insights!

---

## 🔑 Como Obter a Chave da API Gemini

Siga este passo-a-passo para conseguir sua chave de API Gemini gratuitamente:

### Passo 1: Acesse o Google AI Studio

1. Abra seu navegador e acesse: **[Google AI Studio](https://aistudio.google.com/)**
2. Faça login com sua conta Google (crie uma se não tiver)

### Passo 2: Crie uma Nova API Key

1. Na página inicial, clique em **"Get API Key"** (Obter Chave de API)
2. Clique em **"Create API Key in new project"** (Criar chave de API em novo projeto)

### Passo 3: Copie Sua Chave

1. A chave será exibida na tela
2. Clique no ícone de **copiar** para copiar para a área de transferência
3. **Guarde essa chave com segurança** - ela é pessoal e intransferível

### ⚠️ Importante

- **Nunca compartilhe sua chave de API** com outras pessoas
- **Não faça commit da chave** em repositórios públicos
- A chave é gratuita e tem limites de uso por dia
- Para uso em produção, considere criar uma chave com restrições de acesso

---

## 🚀 Como Usar

### 1. **Baixar o Projeto**

```bash
# Clone o repositório (quando estiver disponível)
git clone https://github.com/Feliips/NLW-Esports.git

# Ou simplesmente baixe os arquivos como ZIP
```

### 2. **Abrir a Aplicação**

1. Navegue até a pasta do projeto
2. Abra o arquivo `index.html` em seu navegador favorito
   - Clique duplo no arquivo, ou
   - Clique direito → Abrir com → Navegador

### 3. **Configurar e Usar**

1. Copie sua chave de API Gemini (seguindo o tutorial acima)
2. Cole a chave no campo **"Informe a chave da API"**
3. Selecione o jogo desejado no dropdown **"Selecione um jogo"**
4. Digite sua pergunta no campo **"Faça sua pergunta"**
5. Clique no botão **"PERGUNTAR"**
6. Aguarde a resposta da IA e aprenda! 🎓

### ✅ Requisitos

- ✔️ Navegador moderno (Chrome, Firefox, Edge, Safari)
- ✔️ Conexão com a internet
- ✔️ Chave de API Gemini (gratuita)
- ✔️ Nenhuma instalação adicional necessária!

---

## 📂 Acesso ao Projeto

O projeto foi desenvolvido durante a **NLW Agents da Rocketseat** e está pronto para ser compartilhado em um repositório remoto (GitHub, GitLab, etc).

### Estrutura do Projeto

```
nlw-esports/
├── index.html           # Página principal (HTML)
├── style.css            # Estilos da aplicação (CSS)
├── script.js            # Lógica da aplicação (JavaScript)
├── README.md            # Este arquivo
└── assets/
    ├── logo.png         # Logo do projeto
    └── bg.jpg           # Background da página
```

### Como Clonar e Executar

```bash
# Clonar o repositório
git clone https://github.com/Feliips/NLW-Esports.git

# Navegar para o diretório
cd nlw-esports

# Abrir no navegador
# Abra o arquivo index.html em seu navegador
```

---

## 🛠️ Tecnologias Utilizadas

### Frontend

- **HTML5** - Estrutura semântica da aplicação
- **CSS3** - Estilização responsiva e modern com gradientes
- **JavaScript (Vanilla)** - Lógica da aplicação sem dependências

### APIs e Bibliotecas Externas

- **[Google Gemini API](https://ai.google.dev/)** - IA generativa para respostas especializadas
- **[Showdown.js](https://github.com/showdownjs/showdown)** - Conversor de Markdown para HTML
- **[Google Fonts - Inter](https://fonts.google.com/specimen/Inter)** - Tipografia moderna

### Conceitos e Padrões

- Programação Orientada a Funções
- Manipulação do DOM
- Consumo de APIs REST
- Integração com serviços third-party

---

<div align="center">
  <p>
    <strong>Desenvolvido durante a NLW Agents - Rocketseat</strong>
  </p>
  <p>
    <a href="#-esports-nlw---assistente-de-meta-para-jogos">⬆️ Voltar ao Topo</a>
  </p>
</div>
