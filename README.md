# Hotel TV Interface - Ladda Bay Village

A premium luxury hotel information and promotion web interface designed specifically for 32-inch Smart TVs.

## Features

- Premium luxury hotel aesthetic with gold accent color system
- Full-screen display optimized for 1366x768 (16:9)
- Complete TV remote control navigation
- Four main categories: ROOM, MENU, ACTIVITY, HOTLINE
- Smooth poster carousel with dot indicators
- Lightweight and performant for Smart TV browsers
- No backend required - static hosting compatible

## Quick Start

### Local Development

1. Open `index.html` in a web browser
2. Use arrow keys to navigate (simulates TV remote)
3. Press Enter to select
4. Press Escape or Up arrow to go back

### Deployment

This is a static website. Simply upload all files to any static hosting service:

- **Vercel**: Drag and drop the project folder
- **Netlify**: Drag and drop the project folder
- **GitHub Pages**: Push to a repository and enable Pages

## Asset Structure

```
hotel-tv/
│
├── index.html
├── style.css
├── script.js
├── README.md
│
└── assets/
    │
    ├── background/
    │   └── hotel-bg.jpg
    │
    ├── logo/
    │   └── hotel-logo.png
    │
    ├── room/
    │   ├── room-01.jpg
    │   ├── room-02.jpg
    │   └── room-03.jpg
    │
    ├── menu/
    │   ├── menu-01.jpg
    │   ├── menu-02.jpg
    │   └── menu-03.jpg
    │
    ├── activity/
    │   ├── activity-01.jpg
    │   └── activity-02.jpg
    │
    └── customer-service/
        ├── service-01.jpg
        └── service-02.jpg
```

## Adding Content

### Background Image

Place your hotel background image at:
```
assets/background/hotel-bg.jpg
```

The image will display using `object-fit: contain` to preserve the original aspect ratio without cropping.

### Logo

Place your hotel logo at:
```
assets/logo/hotel-logo.png
```

If no logo is found, a fallback "LB" text logo will display.

### Poster Images

#### ROOM Category
Place poster images in:
```
assets/room/
```

#### MENU Category
Place poster images in:
```
assets/menu/
```

#### ACTIVITY Category
Place poster images in:
```
assets/activity/
```

#### HOTLINE Category
Place poster images in:
```
assets/customer-service/
```

### Updating the Configuration

After adding images, update the `script.js` file's `categories` object:

```javascript
const categories = {
    room: {
        title: 'ROOM',
        posters: [
            'assets/room/room-01.jpg',
            'assets/room/room-02.jpg',
            'assets/room/room-03.jpg'
        ]
    },
    menu: {
        title: 'MENU',
        posters: [
            'assets/menu/menu-01.jpg',
            'assets/menu/menu-02.jpg',
            'assets/menu/menu-03.jpg',
            'assets/menu/menu-04.jpg'
        ]
    },
    activity: {
        title: 'ACTIVITY',
        posters: [
            'assets/activity/activity-01.jpg',
            'assets/activity/activity-02.jpg'
        ]
    },
    'hotline': {
        title: 'HOTLINE',
        posters: [
            'assets/customer-service/service-01.jpg',
            'assets/customer-service/service-02.jpg'
        ]
    }
};
```

## TV Remote Control Navigation

### Home Screen

| Key | Action |
|-----|--------|
| Left Arrow | Move focus left |
| Right Arrow | Move focus right |
| Up Arrow | Move focus left (wraps) |
| Down Arrow | Move focus right (wraps) |
| Enter / OK | Open selected category |

### Category Screen

| Key | Action |
|-----|--------|
| Left Arrow | Previous poster |
| Right Arrow | Next poster |
| Up Arrow | Return to Home |
| Escape / Backspace | Return to Home |
| Enter / OK | Activate focused element |

## Image Display Rules

- **INFORMATION POSTERS**: Always use `object-fit: contain`
- **Never crop** important content from posters
- **Never stretch** or distort images
- **Preserve original aspect ratio** for all images
- Portrait posters remain portrait with space around them
- Landscape posters remain landscape
- Empty space around posters is acceptable and preferred

## Customization

### Colors

Edit the CSS variables in `style.css`:

```css
:root {
    --primary-gold: #C9A227;
    --light-gold: #E6C766;
    --dark-gold: #8A6A16;
    --background: #0B0B0B;
    --secondary-dark: #17130B;
    --warm-neutral: #D8C9A6;
    --white: #F5F3ED;
}
```

### Typography

The interface uses Montserrat font. To change, update the Google Fonts link in `index.html` and the font-family in `style.css`.

## Browser Compatibility

- Chrome (Smart TV browsers)
- Firefox
- Safari
- Edge

## Technical Notes

- Pure HTML5, CSS3, and Vanilla JavaScript
- No external dependencies or frameworks
- Optimized for 1366x768 resolution
- Responsive for 1280x720 and 1920x1080
- Uses object-fit: contain to preserve image aspect ratios
- TV-safe area padding prevents content clipping
- Lightweight and fast loading

## License

Free to use for hotel and hospitality projects.
