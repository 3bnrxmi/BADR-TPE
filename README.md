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

## Configuration (en haut du script, dans `index.html`)

```js
const CONTACT = { email: '' };                  // ex. email: 'tpe@badr.dz'
const ADVISOR_PIN = '7845';                     // code de l'Espace conseiller
```

- **CONTACT** : adresse qui reçoit les demandes. Après l'enregistrement, le commerçant envoie sa demande par e-mail avec un message déjà rempli. Tant que l'adresse est vide, l'e-mail s'ouvre sans destinataire.
- **ADVISOR_PIN** : code à 4 chiffres de l'« Espace conseiller » (registre, export, statut de traitement : « En cours » ou « TPE installé », confirmé par un appui de 2 secondes). C'est une protection légère : le code est lisible dans le fichier, il évite seulement que les commerçants tombent sur ces outils par hasard.

## Wilaya de Blida et agences

Le site est réservé à la wilaya de Blida (25 communes, liste intégrée, sans connexion requise) et à ses 11 agences : AFI 425 Blida, ALE 426 Blida, ALE 427 Ouled Yaïch, ALE 428 Meftah, ALE 429 Boufarik, ALE 430 Bouinan, ALE 435 El Affroun, ALE 436 Larbaa, ALE 441 Mouzaïa, ALE 444 Bougara, ALE 447 Blida.

- **Agence de suivi** : proposée automatiquement selon la commune (`NEAREST_AGENCY` dans le script, modifiable), le commerçant peut en choisir une autre.
- **Agence du compte** : demandée quand le commerçant répond « Oui » à « Avez-vous un compte BADR ? ».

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
