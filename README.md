# Carousel Slider Responsive

Un carousel/slider responsive en HTML, CSS et JavaScript vanilla avec navigation par points et auto-play.

## Fonctionnalités

✨ **Auto-play** - Rotation automatique des slides tous les 5 secondes

🎯 **Navigation par points** - Cliquez sur les points pour aller à un slide spécifique

⬅️➡️ **Boutons de navigation** - Navigation précédent/suivant

📱 **Responsive** - Adapté pour desktop, tablette et mobile

⏸️ **Pause au survol** - L'auto-play se met en pause au survol (desktop) ou au toucher (mobile)

🎨 **Design moderne** - Gradient et animations fluides

## Structure du projet

```
├── index.html       # Structure HTML
├── styles.css       # Styles CSS responsive
├── script.js        # Logique JavaScript du carousel
└── README.md        # Documentation
```

## Utilisation

1. **Clonez le repository**
   ```bash
   git clone https://github.com/maeevbr/carousel-slider.git
   cd carousel-slider
   ```

2. **Ouvrez `index.html` dans votre navigateur**
   ```bash
   open index.html
   ```

## Personnalisation

### Modifier le délai d'auto-play

Dans `script.js`, modifiez la valeur en millisecondes :
```javascript
this.autoPlayDelay = 5000; // Changez 5000 en votre valeur désirée
```

### Ajouter/Modifier les slides

Dans `index.html`, ajoutez un nouveau slide :
```html
<div class="carousel-slide">
    <img src="votre-image.jpg" alt="Description">
    <div class="slide-content">
        <h2>Titre du slide</h2>
        <p>Description du slide</p>
    </div>
</div>
```

N'oubliez pas d'ajouter un point de navigation correspondant :
```html
<span class="dot" data-index="4"></span>
```

### Changer les couleurs

Modifiez les couleurs dans `styles.css` :
- `background` - Couleur de fond des slides
- `color` - Couleur du texte
- `border-color` et `background` des dots pour la navigation

## Breakpoints responsifs

- **Desktop** : 1200px et plus
- **Tablette** : 768px à 1199px
- **Mobile** : moins de 480px

## Navigateurs supportés

- Chrome/Chromium (dernières versions)
- Firefox (dernières versions)
- Safari (dernières versions)
- Edge (dernières versions)

## Licence

Ce projet est ouvert à la modification et à l'utilisation personnelle.

## Auteur

Créé avec ❤️
