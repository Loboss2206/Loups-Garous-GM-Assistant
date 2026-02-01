# 🐺 Loups-Garous GM Assistant

[🇬🇧 English Version](README_EN.md)

[![React](https://img.shields.io/badge/React-18-blue)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.2-brightgreen)](https://vitejs.dev/)
[![Tailwind](https://img.shields.io/badge/TailwindCSS-3.4-teal)](https://tailwindcss.com/)
[![Cypress](https://img.shields.io/badge/Cypress-15.7-red)](https://www.cypress.io/)
[![Licence](https://img.shields.io/badge/Licence-MIT-lightgrey)](LICENSE)

**Loups-Garous GM Assistant** est une application web conçue pour aider les **Game Masters / Maîtres du Jeu** à préparer, gérer et suivre une partie de *Loups-Garous de Thiercelieux*, sans papier ni oublis.

L’application est pensée pour un usage **côté meneur de jeu uniquement** et couvre les besoins d’une partie entière avec les [rôles](#rôles-disponibles) actuellement implémentés.

---

## 📑 Sommaire

- [✨ Fonctionnalités principales](#-fonctionnalités-principales)  
- [🎲 Rôles disponibles](#-rôles-disponibles)  
- [🚧 Fonctionnalités prévues](#-fonctionnalités-prévues)
- [🛠️ Stack technique](#️-stack-technique)
- [▶️ Lancer le projet en local](#️-lancer-le-projet-en-local)
- [🎯 Objectif du projet](#-objectif-du-projet)  
- [📌 Statut du projet](#-statut-du-projet)  

---

## ✨ Fonctionnalités principales

- ⚙️ **Configuration avancée de la partie**
  - Création et paramétrage des joueurs
  - Attribution et gestion des rôles
  - Options pour activer ou désactiver différentes **variantes du jeu**

- 📜 **Historique des événements**
  - Journal clair des actions et événements survenus pendant la partie
  - Aide-mémoire pour le GM afin d’éviter les oublis ou incohérences

- 🌙 **Gestion du déroulement du jeu**
  - Enchaînement des phases nuit / jour
  - Indications sur l’ordre des actions et les possibilités pour chacune
  - Suivi de l’état des joueurs (vivants / morts)

- 🖥️ **Interface pensée pour le GM**
  - Utilisation rapide pendant la partie
  - Lisibilité et clarté même avec un grand nombre de joueurs

---

## 🎲 Rôles disponibles

- Simple-Villageois
- Loup-Garou
- Voyante
- Sorcière
- Chasseur
- Cupidon
- Petite Fille
- Voleur

---

## 🚧 Fonctionnalités prévues

- ➕ Intégration des extensions et rôles avancés ainsi que de nouvelles options
- 📱 Mode joueurs connectés :
  - Actions réalisées directement depuis le téléphone des joueurs
  - Interactions discrètes et sécurisées
  - Synchronisation en temps réel
- 🎨 Améliorations continues de l’expérience utilisateur (UX/UI)
- 🌐 Support multilingue
- 🏷️ Possibilité de créer et partager des configurations de parties personnalisées

---

## 🛠️ Stack technique

- **Frontend** : React
- **Bundler** : Vite
- **Styling** : Tailwind CSS
- **Tests E2E** : Cypress

---

## ▶️ Lancer le projet en local

```bash
# Installation des dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Lancer les tests end-to-end
npx cypress run
```

## 🎯 Objectif du projet

Offrir au Game Master un outil flexible pour :

- configurer sa partie selon ses règles et variantes

- suivre précisément les événements

- fluidifier le déroulement du jeu

Tout en posant les bases d’une future expérience connectée pour les joueurs.

## 📌 Statut du projet

✅ Première version fonctionnelle

🧪 En développement actif pour ajouter de la jouabilité