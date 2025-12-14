# 🏆 Serge Formation - Site Web

Site web professionnel pour Serge Formation, développé avec Next.js 16, TypeScript et Tailwind CSS v4.

## 🎨 Design

### Couleurs
- **Primaire** : `#0A2A43` (Bleu marine foncé)
- **Secondaire** : `#F2F4F7` (Gris clair)
- **Accent** : `#D5A84D` (Or)

### Typographie
- **Police** : Poppins (Bold et Regular)

## 📁 Structure du site

Le site comprend 7 pages :

1. **Accueil** (`/`) - Page d'accueil avec présentation générale
2. **Qui suis-je** (`/qui-suis-je`) - Présentation de Serge et de sa mission
3. **Formations** (`/formations`) - Liste détaillée des formations disponibles
4. **Méthodologie** (`/methodologie`) - Processus pédagogique en 5 étapes
5. **Nos valeurs** (`/valeurs`) - Les 5 valeurs fondamentales
6. **Témoignages** (`/temoignages`) - Avis clients et statistiques
7. **Contact** (`/contact`) - Formulaire de contact et coordonnées

## 🚀 Démarrage rapide

### Installation

```bash
cd formation
npm install
```

### Lancement en développement

```bash
npm run dev
```

Le site sera accessible sur [http://localhost:3000](http://localhost:3000)

### Build de production

```bash
npm run build
npm start
```

## 📦 Technologies utilisées

- **Next.js 16** - Framework React
- **TypeScript** - Typage statique
- **Tailwind CSS v4** - Framework CSS
- **React 19** - Bibliothèque JavaScript

## 🖼️ Images

Les images sont stockées dans le dossier `/public` :
- `logo.png` - Logo de Serge Formation
- `serge.png` - Photo de Serge

## ✨ Fonctionnalités

- ✅ Design responsive (mobile, tablette, desktop)
- ✅ Navigation sticky avec menu mobile
- ✅ Animations et transitions fluides
- ✅ Formulaire de contact interactif
- ✅ SEO optimisé
- ✅ Performance optimale avec Next.js

## 🎯 Prochaines étapes

1. **Formulaire de contact** : Intégrer un service d'envoi d'emails (ex: EmailJS, SendGrid)
2. **Images supplémentaires** : Ajouter plus de visuels pour les formations
3. **Blog** : Ajouter une section blog pour du contenu régulier
4. **Témoignages dynamiques** : Connecter à une base de données pour gérer les témoignages
5. **Analytics** : Intégrer Google Analytics ou Plausible
6. **SEO avancé** : Ajouter des meta descriptions, Open Graph, etc.

## 📝 Personnalisation

### Modifier les coordonnées de contact

Éditez le fichier `/app/components/Footer.tsx` et `/app/contact/page.tsx` pour mettre à jour :
- Email
- Téléphone
- Localisation

### Ajouter une formation

Éditez le fichier `/app/formations/page.tsx` et ajoutez un nouvel objet dans le tableau `formations`.

### Modifier les couleurs

Les couleurs sont définies dans `/app/globals.css` :

```css
:root {
  --primary: #0A2A43;
  --secondary: #F2F4F7;
  --accent: #D5A84D;
}
```

## 📄 License

Ce projet est privé et appartient à Serge Formation.

## 👨‍💻 Développement

Développé avec ❤️ pour Serge Formation
