# Documentation technique — Plant Digital Nursery
**Projet** : Brief 02 — Digital Farming School
**Auteur** : VIEKNEKOU Koffi Bogar
**Date** : 24 novembre – 07 décembre 2026

## 1. Contexte et objectif
Site statique interactif pour un salon de vulgarisation agricole. Présente la conduite d'une pépinière de poivrons (Semis, Plantation, Acclimatation, Entretien, Récolte) ainsi que l'exploration des technologies Agritech modernes (Drones, Capteurs IoT, Diagnostic de parcelle).

## 2. Environnement de travail
| Élément | Choix |
|---------|-------|
| Éditeur | Visual Studio Code |
| Versionnement | Git + GitHub |
| Maquettage | Figma |

## 3. Maquettage (C2N2)
**Prototype Figma :** https://www.figma.com/design/neb9n0ecfeXY6QUUkK5ilO/Sans-titre?node-id=0-1&t=4XJYQF3OzG8ZRC1z-1

## 4. Architecture
Voir l'arborescence détaillée dans le README.md :
index.html, parcours.html, css/ (style.css, parcours.css), js/script.js, images/images/, images/videos/, README.md.

## 5. Navigation
Accueil → section parcours → capsules vidéos et fiches étapes → retour au menu.
Accueil → section technologies → présentation des outils (Drone, Capteur NDVI, Sonde IoT, Station météo).

## 6. Balises sémantiques
header, nav, main, section, article, figure, figcaption, video, , aside.

## 7. CSS

Grid et Flexbox pour la mise en page

Media queries pour le responsive

Séparation en deux fichiers : style.css (global) et parcours.css puis technologie.css
