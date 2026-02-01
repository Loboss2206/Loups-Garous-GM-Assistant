# 🐺 Loups-Garous GM Assistant

[🇫🇷 French Version](README.md)

[![React](https://img.shields.io/badge/React-18-blue)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.2-brightgreen)](https://vitejs.dev/)
[![Tailwind](https://img.shields.io/badge/TailwindCSS-3.4-teal)](https://tailwindcss.com/)
[![Cypress](https://img.shields.io/badge/Cypress-15.7-red)](https://www.cypress.io/)
[![License](https://img.shields.io/badge/License-MIT-lightgrey)](LICENSE)

**Loups-Garous GM Assistant** is a web application designed to help **Game Masters (GM)** prepare, manage, and track a game of *The Werewolves of Miller's Hollow* without the need for paper or the risk of forgetting details.

The application is intended for **Game Master use only** and covers the needs of an entire game with the [roles](#-available-roles) currently implemented.

---

## 📑 Table of Contents

- [✨ Key Features](#-key-features)  
- [🎲 Available Roles](#-available-roles)  
- [🚧 Planned Features](#-planned-features)
- [🛠️ Tech Stack](#️-tech-stack)
- [▶️ Local Setup](#️-local-setup)
- [🎯 Project Goal](#-project-goal)  
- [📌 Project Status](#-project-status)  

---

## ✨ Key Features

- ⚙️ **Advanced Game Configuration**
  - Player creation and setup
  - Role assignment and management
  - Options to enable or disable various **game variants**

- 📜 **Event History**
  - Clear log of actions and events occurring during the game
  - Memory aid for the GM to avoid oversights or inconsistencies

- 🌙 **Game Flow Management**
  - Seamless transition between Night and Day phases
  - Guidance on action sequence and available options for each role
  - Real-time player status tracking (Alive / Dead)

- 🖥️ **GM-Centric Interface**
  - Optimized for quick use during live sessions
  - High readability even with a large number of players

---

## 🎲 Available Roles

- Villager
- Werewolf
- Seer
- Witch
- Hunter
- Cupid
- Little Girl
- Thief

---

## 🚧 Planned Features

- ➕ Integration of expansion packs, advanced roles, and new options
- 📱 Connected Player Mode:
  - Actions performed directly from players' phones
  - Discreet and secure interactions
  - Real-time synchronization
- 🎨 Continuous UX/UI improvements
- 🌐 Multilingual support
- 🏷️ Custom game configuration creation and sharing

---

## 🛠️ Tech Stack

- **Frontend**: React
- **Bundler**: Vite
- **Styling**: Tailwind CSS
- **E2E Testing**: Cypress
- **CI/CD**: GitHub Actions & Docker Hub

---

## ▶️ Local Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run end-to-end tests
npx cypress run
```

## 🎯 Project Goal
Provide the Game Master with a flexible tool to:

Configure the game according to specific rules and variants

Precisely track events

Streamline the game flow

## 📌 Project Status

✅ First functional version

🧪 Under active development to add more gameplay features