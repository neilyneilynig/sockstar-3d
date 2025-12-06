# SockStar 3D - Premium Socks E-Commerce Website

A modern, interactive e-commerce website for SockStar featuring stunning 3D animations and effects.

## Features

- **3D Animated Background**: Dynamic particle system and wave grid in the hero section
- **Interactive 3D Sock Models**: Rotating 3D sock visualizations for each product section
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Smooth Animations**: Hover effects and transitions throughout
- **Modern Stack**: Built with Next.js, React, and Three.js

## Technology Stack

- **Framework**: Next.js 16 (React 19)
- **3D Graphics**: Three.js with React Three Fiber
- **3D Helpers**: @react-three/drei
- **Styling**: Custom CSS with modern animations

## Getting Started

### Installation

Dependencies are already installed. If you need to reinstall:

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

Build for production:

```bash
npm run build
npm start
```

## Project Structure

```
sockstar-3d/
├── app/
│   ├── layout.js          # Root layout
│   ├── page.js            # Main page with all sections
│   └── globals.css        # Global styles
├── components/
│   ├── ThreeBackground.js # 3D animated background
│   └── SockModel3D.js     # 3D sock model component
└── package.json
```

## Sections

1. **Hero**: Animated 3D background with call-to-action
2. **Vibrant Patterns**: Showcase of colorful sock designs
3. **Perfect Fit**: Emphasizes comfort and engineering
4. **Comfort and Style**: Premium materials and technology
5. **Luxurious Socks**: Luxury collection highlight
6. **Unique Socks**: Limited editions and exclusive designs
7. **Footer**: Quick links, support, and social media

## Customization

### Colors

Edit sock colors in `app/page.js`:

```javascript
<SockModel3D color="#ff6b6b" />
```

### 3D Settings

Modify particle count, wave intensity, and animation speeds in:
- `components/ThreeBackground.js`
- `components/SockModel3D.js`

### Styling

Update global styles in `app/globals.css`

## License

© 2025 SockStar, Inc. All rights reserved
