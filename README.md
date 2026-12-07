# 👨‍🍳 Chef Claude

Chef Claude is an AI-powered recipe generator built with React and Vite. The application allows users to enter ingredients they have available and generates personalized recipe suggestions using artificial intelligence through the Hugging Face API.

## 📸 Application Screenshots

<p align="center">
  <img src="src/images/Screenshots/screen1.png" width="48%" alt="Chef Claude Screenshot 1" />
  <img src="src/images/Screenshots/Screen2.png" width="48%" alt="Chef Claude Screenshot 2" />
</p>

<p align="center">
  <img src="src/images/Screenshots/screen3.png" width="48%" alt="Chef Claude Screenshot 3" />
  <img src="src/images/Screenshots/screen4.png" width="48%" alt="Chef Claude Screenshot 4" />
</p>

---

## 🚀 Features

- Add ingredients through an interactive user interface.
- Dynamically display available ingredients.
- Generate AI-powered recipe suggestions.
- Manage application state using React Hooks.
- Render content dynamically based on user interactions.
- Communicate with an external AI API.
- Clean and user-friendly interface.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React | Frontend development |
| JavaScript (ES6+) | Application logic |
| Vite | Development environment and build tool |
| HTML5 | Application structure |
| CSS3 | Styling and layout |
| Hugging Face API | AI-powered recipe generation |
| Git & GitHub | Version control |

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Micheal3001/Chef-Claude-.git
```

### 2. Navigate to the project directory

```bash
cd Chef-Claude-
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure the Hugging Face API

Create an access token through [Hugging Face](https://huggingface.co/settings/tokens).

Configure the token securely on the server side. Never expose private API tokens in frontend code or commit them to GitHub.

### 5. Run the application

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## 📖 How It Works

1. The user enters available ingredients.
2. React updates the ingredient list using state management.
3. The ingredients are provided to the AI model.
4. The AI generates a recipe based on the available ingredients.
5. The generated recipe is displayed in the application.

## 🧠 Concepts Practiced

This project demonstrates practical knowledge of:

- React functional components
- Props and component communication
- React Hooks (`useState`)
- State management
- Event handling
- Form handling
- Conditional rendering
- Dynamic list rendering
- Asynchronous JavaScript
- API integration
- Component-based architecture
- Git version control

## 🎯 Project Objective

The objective of this project is to strengthen practical frontend development skills while exploring the integration of artificial intelligence into modern web applications.
