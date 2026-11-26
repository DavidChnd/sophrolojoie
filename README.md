# Sophrolo'Joie – Site web

Site de Cathy de Almeida, sophrologue à Montauriol.

## Fichiers

```
sophrolojoie/
├── index.html                    ← Accueil
├── la-sophrologie.html           ← La sophrologie
├── seances-et-tarifs.html        ← Séances & tarifs
├── votre-sophrologue.html        ← Votre sophrologue
├── contact.html                  ← Contact
├── styles.css                    ← Feuille de style unique (couleurs du brief en haut du fichier)
├── script.js                     ← Menu, animations, formulaire
└── images/                       ← Photos et icônes
```

## Formulaire de contact

Le formulaire passe par le service gratuit FormSubmit (https://formsubmit.co).

1. Ouvrir `script.js` et renseigner l'adresse de Cathy : `const CONTACT_EMAIL = 'adresse@exemple.fr';`
2. Envoyer un premier message test depuis le site.
3. Cathy reçoit un e-mail de FormSubmit : cliquer une fois sur le lien de confirmation.

Tant que l'adresse est vide, le formulaire affiche un message invitant à appeler le 06 16 17 28 69.

## Reste à compléter

- Lien exact de la page Facebook (`index.html` et `contact.html`, actuellement une recherche Facebook).

## Hébergement sur GitHub Pages

1. **Settings → Pages**, branche `main` comme source.
2. Le site est accessible à : `https://davidchnd.github.io/sophrolojoie/`

## Nom de domaine sophrolojoie.fr (optionnel)

- Créer un fichier `CNAME` contenant uniquement : `sophrolojoie.fr`
- Chez le registrar, enregistrements A vers 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
