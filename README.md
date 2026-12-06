# BADR · TPE

Page commerciale de demande de Terminal de Paiement Électronique (TPE) pour la BADR — Banque de l'Agriculture et du Développement Rural.

## Contenu

- `index.html` : le site complet en un seul fichier (HTML, CSS et JavaScript, sans dépendance à installer).

## Fonctionnalités

- Page d'accueil : présentation du TPE, tarifs gratuits (location, paiements par carte, paiement par internet), étapes, commerces concernés, cartes CIB BADR, FAQ.
- Formulaire de demande : 69 wilayas et communes associées, validation des champs, reçu imprimé animé avec QR code.
- Registre local des demandes : modification, suppression, export TXT / CSV / copie.
- Les données restent dans le navigateur de l'appareil (IndexedDB, sinon localStorage, sinon mémoire).

## Utilisation

Ouvrir `index.html` dans un navigateur. Aucun serveur n'est nécessaire.

## Publication et application Android

Le site est une application web installable (PWA) :

- `manifest.webmanifest` : nom, couleurs et icônes de l'application.
- `service-worker.js` : fonctionnement hors ligne. Changer `VERSION` à chaque mise à jour pour que les applications installées récupèrent la nouvelle page.
- `icons/` et `favicon.png` : icônes générées à partir du logo BADR.

Publication avec GitHub Pages : **Settings → Pages → Source : Deploy from a branch → `main` / `(root)` → Save**. Le site est alors en ligne à l'adresse `https://3bnrxmi.github.io/BADR-TPE/`.

Installation sur Android : ouvrir l'adresse dans Chrome, puis **menu ⋮ → Installer l'application** (ou le bouton « Installer l'application » en bas de la page).

## Avant publication

- Remplacer le lettrage « CIB » des cartes par le logo officiel GIE Monétique.
- L'utilisation du nom, du logo et des éléments de marque BADR nécessite la validation des services habilités de la banque.
