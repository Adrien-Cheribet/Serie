# 🩺 Dr. House — Site de présentation

> *« Tout le monde ment. »* — Dr Gregory House

Ce site fait la présentation de la série *Dr. House*. Si vous ne l'avez pas vue, arrêtez tout de suite ce que vous êtes en train de faire et allez immédiatement la voir !

## 📄 Contenu du site

Le site est composé de trois pages principales reliées par une barre de navigation commune, avec un **mode sombre persistant** (`localStorage` + préférence système) :

* **`index.html` (Synopsis)** : affiche de la série accompagnée du slogan emblématique *« Tout le monde ment. »*, présentation générale de la série, de l'hôpital universitaire fictif de Princeton-Plainsboro et de l'équipe de production (David Shore, Katie Jacobs, Paul Attanasio et Bryan Singer).
* **`personnages.html` (Personnages)** : fiches détaillées des protagonistes, alliés, membres de l'équipe médicale et antagonistes majeurs, avec un **filtre interactif par catégorie** en JavaScript.
* **`saisons.html` (Saisons)** : informations de diffusion (USA/France), **chronologie des 8 saisons** sous forme de menus déroulants (accordéon Bootstrap) et **tableau récapitulatif** des épisodes et scores critiques.

## 🛠️ Technologies utilisées

* **HTML5** & **CSS3** (`style.css`)
* **Bootstrap 5.3** (grille responsive, cartes, accordéon, tableau, navigation et thème sombre)
* **Bootstrap Icons 1.11**
* **JavaScript** (`js/dark-mode.js` pour le mode sombre et filtrage dynamique des personnages)

## 📁 Structure du projet

```text
├── index.html
├── personnages.html
├── saisons.html
├── style.css
├── README.md
├── .gitignore
├── js/
│   └── dark-mode.js
└── image/
    ├── Affiche.jpg
    ├── Logo.png
    ├── Princeton.jpg
    └── ...