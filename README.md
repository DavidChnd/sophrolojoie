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

Le formulaire passe par le service gratuit Web3Forms (https://web3forms.com, 250 messages par mois). FormSubmit a été abandonné en décembre 2026 (pannes à répétition).

1. La clé d'accès Web3Forms est dans le champ caché `access_key` des formulaires (`index.html` et `contact.html`). Elle est publique par conception.
2. Les messages arrivent dans la boîte mail reliée à cette clé (catherinedealmeida47@gmail.com).
3. Après l'envoi, le champ `redirect` ramène le visiteur sur la même page avec un message de confirmation (même domaine obligatoire en offre gratuite).

## Hébergement sur GitHub Pages

1. **Settings → Pages**, branche `main` comme source.
2. Le site est accessible à : `https://cathy-sophrologue47.fr/` (l'ancienne adresse davidchnd.github.io/sophrolojoie redirige vers le nouveau domaine)

## Nom de domaine : cathy-sophrologue47.fr

- Acheté chez OVH (au nom de David), relié au site par le fichier `CNAME` à la racine du dépôt.
- Zone DNS chez OVH : 4 enregistrements A sur le domaine principal vers 185.199.108.153, 185.199.109.153, 185.199.110.153 et 185.199.111.153, et un CNAME `www` vers `davidchnd.github.io.`. Les MX et SPF d'OVH sont conservés pour la messagerie.
- Dans Settings → Pages, cocher « Enforce HTTPS » une fois le certificat émis par GitHub.
