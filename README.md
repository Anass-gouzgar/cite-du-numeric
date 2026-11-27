# Cité du Numérique

Site vitrine de la Cité du Numérique, un incubateur pour entrepreneurs : présentation, programmes
d'accompagnement, services (création de site web, design, étude de marché, espace événementiel, studios,
domiciliation) et formulaire de contact.

**En ligne :** https://cite-du-numerique.vercel.app

## Pages

- **Accueil** : présentation, vidéo, programmes et services
- **Qui sommes-nous ?** : mission, histoire, valeurs
- **Contact** : formulaire qui prépare le message dans votre messagerie (ou sur WhatsApp)

## Contenu

Tout ce qui doit être réel se trouve dans un seul fichier : [`content/site.js`](content/site.js).
Chiffres clés, partenaires, témoignages, actualités, équipe, coordonnées et réseaux sociaux.
Une section dont la liste est vide reste masquée, donc rien d'inventé n'apparaît sur le site.

## Stack

- Next.js 15 (App Router) et React 19
- Tailwind CSS 3
- Swiper (témoignages), react-fast-marquee (partenaires), react-icons

## Lancer le projet

Node.js 20 ou plus.

```bash
npm install
npm run dev
```

| Commande        | Rôle                           |
| --------------- | ------------------------------ |
| `npm run dev`   | Serveur de développement       |
| `npm run build` | Build de production            |
| `npm start`     | Sert le build de production    |
| `npm run lint`  | ESLint (échoue au moindre avertissement) |

## Structure

```
app/                 # pages (accueil, Qui sommes-nous ?, Contact), sitemap, robots
modules/             # sections de chaque page (Home, AboutUs, ContactUs, Global)
content/site.js      # contenu réel du site
content/navigation.js
public/              # images (WebP) et vidéo de présentation
```
