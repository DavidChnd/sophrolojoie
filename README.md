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

1. L'adresse de Cathy est dans l'attribut `action` des formulaires (`index.html` et `contact.html`) : `catherinedealmeida47@gmail.com`.
2. Envoyer un premier message test depuis le site.
3. Cathy reçoit un e-mail de FormSubmit : cliquer une fois sur le lien de confirmation.


## Hébergement sur GitHub Pages

1. **Settings → Pages**, branche `main` comme source.
2. Le site est accessible à : `https://cathy-sophrologue47.fr/` (l'ancienne adresse davidchnd.github.io/sophrolojoie redirige vers le nouveau domaine)

## Nom de domaine : cathy-sophrologue47.fr

- Acheté chez OVH (au nom de David), relié au site par le fichier `CNAME` à la racine du dépôt.
- Zone DNS chez OVH : 4 enregistrements A sur le domaine principal vers 185.199.108.153, 185.199.109.153, 185.199.110.153 et 185.199.111.153, et un CNAME `www` vers `davidchnd.github.io.`. Les MX et SPF d'OVH sont conservés pour la messagerie.
- Dans Settings → Pages, cocher « Enforce HTTPS » une fois le certificat émis par GitHub.
