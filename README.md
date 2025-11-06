# ⏱️ Study Timer

[English](#english) | [Português](#português)

---

## English

### 📖 Description

A modern and responsive study timer built with React Hooks. This application helps users manage their study sessions with a countdown timer, visual alerts, and session statistics tracking.

### ✨ Features

- **Timer Controls**
  - Start button (begins countdown)
  - Pause button (pauses the timer)
  - Reset button (returns to initial time)

- **Time Configuration**
  - Input field to set session duration in minutes (e.g., 25 minutes)
  - Time displayed in MM:SS format

- **Visual Alerts**
  - Color change when less than 1 minute remains (yellow with pulse animation)
  - Completion message when time runs out (green background)

- **Statistics**
  - Counter for completed sessions
  - Total study time tracker

### 🛠️ Technologies Used

- React 19.1.1
- Vite 7.1.7
- CSS3 (with modern features like gradients and animations)
- React Hooks (useState, useEffect)

### 📂 Project Structure

```
study-timer/
├── src/
│   ├── components/
│   │   ├── StudyTimer.jsx       # Main component
│   │   ├── TimeDisplay.jsx      # Time display with visual alerts
│   │   ├── TimerControls.jsx    # Control buttons
│   │   ├── TimeInput.jsx        # Session duration input
│   │   └── Statistics.jsx       # Statistics display
│   ├── styles/
│   │   └── globalStyles.css     # Global styles
│   ├── App.jsx                  # Root component
│   └── main.jsx                 # Application entry point
├── index.html
├── package.json
└── vite.config.js
```

### 🚀 How to Run the Project

#### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

#### Installation Steps

1. **Clone the repository** (if applicable):
   ```bash
   git clone <repository-url>
   cd study-timer
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   - The application will be available at `http://localhost:5173`
   - Or the URL shown in the terminal

#### Build for Production

```bash
npm run build
```

The production files will be generated in the `dist/` folder.

#### Preview Production Build

```bash
npm run preview
```

### 💡 How to Use

1. **Set Session Duration**: Enter the desired number of minutes (default is 25)
2. **Start Timer**: Click the "Start" button to begin the countdown
3. **Pause**: Click "Pause" to temporarily stop the timer
4. **Reset**: Click "Reset" to return to the initial time
5. **Track Progress**: View your completed sessions and total study time in the statistics section

### 🎨 Design Features

- Modern gradient background (purple/blue)
- Smooth animations and transitions
- Fully responsive design (mobile, tablet, and desktop)
- Visual feedback for user interactions
- Pulse animation when time is running low

---

## Português

### 📖 Descrição

Um temporizador de estudos moderno e responsivo desenvolvido com React Hooks. Esta aplicação ajuda os usuários a gerenciar suas sessões de estudo com um temporizador de contagem regressiva, alertas visuais e rastreamento de estatísticas de sessões.

### ✨ Funcionalidades

- **Controle do Timer**
  - Botão Iniciar (começa a contagem regressiva)
  - Botão Pausar (pausa o temporizador)
  - Botão Resetar (volta ao tempo inicial)

- **Configuração de Tempo**
  - Campo de entrada para definir a duração da sessão em minutos (ex: 25 minutos)
  - Tempo exibido no formato MM:SS

- **Alertas Visuais**
  - Mudança de cor quando falta menos de 1 minuto (amarelo com animação de pulso)
  - Mensagem de conclusão quando o tempo acaba (fundo verde)

- **Estatísticas**
  - Contador de sessões completadas
  - Rastreamento do tempo total de estudo

### 🛠️ Tecnologias Utilizadas

- React 19.1.1
- Vite 7.1.7
- CSS3 (com recursos modernos como gradientes e animações)
- React Hooks (useState, useEffect)

### 📂 Estrutura do Projeto

```
study-timer/
├── src/
│   ├── components/
│   │   ├── StudyTimer.jsx       # Componente principal
│   │   ├── TimeDisplay.jsx      # Exibição do tempo com alertas visuais
│   │   ├── TimerControls.jsx    # Botões de controle
│   │   ├── TimeInput.jsx        # Input de duração da sessão
│   │   └── Statistics.jsx       # Exibição de estatísticas
│   ├── styles/
│   │   └── globalStyles.css     # Estilos globais
│   ├── App.jsx                  # Componente raiz
│   └── main.jsx                 # Ponto de entrada da aplicação
├── index.html
├── package.json
└── vite.config.js
```

### 🚀 Como Executar o Projeto

#### Pré-requisitos

- Node.js (versão 16 ou superior)
- npm ou yarn

#### Passos para Instalação

1. **Clone o repositório** (se aplicável):
   ```bash
   git clone <url-do-repositório>
   cd study-timer
   ```

2. **Instale as dependências**:
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento**:
   ```bash
   npm run dev
   ```

4. **Abra no navegador**:
   - A aplicação estará disponível em `http://localhost:5173`
   - Ou na URL mostrada no terminal

#### Build para Produção

```bash
npm run build
```

Os arquivos de produção serão gerados na pasta `dist/`.

#### Visualizar Build de Produção

```bash
npm run preview
```

### 💡 Como Usar

1. **Definir Duração da Sessão**: Digite o número desejado de minutos (padrão é 25)
2. **Iniciar Timer**: Clique no botão "Start" para começar a contagem regressiva
3. **Pausar**: Clique em "Pause" para parar temporariamente o temporizador
4. **Resetar**: Clique em "Reset" para retornar ao tempo inicial
5. **Acompanhar Progresso**: Visualize suas sessões completadas e tempo total de estudo na seção de estatísticas

### 🎨 Características do Design

- Fundo com gradiente moderno (roxo/azul)
- Animações e transições suaves
- Design totalmente responsivo (mobile, tablet e desktop)
- Feedback visual para interações do usuário
- Animação de pulso quando o tempo está acabando

---

### 📄 Licença

Este projeto foi desenvolvido como atividade da disciplina de Programação WEB I.

---

### 👨‍💻 Autor

Desenvolvido por Guilherme Tavares
