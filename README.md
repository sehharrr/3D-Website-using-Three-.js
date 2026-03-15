# 3D Website using Three.js

A 3D e-commerce site built with **React**, **Vite**, and **Three.js** (via React Three Fiber). Browse products, view them in an interactive 3D viewer, add to cart, and complete checkout (UI only).

## Tech stack

- **Vite** – build and dev server  
- **React 18** + **TypeScript**  
- **Three.js** + **React Three Fiber** (`@react-three/fiber`) – 3D rendering in React  
- **@react-three/drei** – OrbitControls, Environment, useGLTF, etc.  
- **React Router** – client-side routing  

## Features

- **Home** – hero section and featured products  
- **Products** – grid of product cards with images and prices  
- **Product detail** – interactive 3D viewer (orbit, zoom) + add to cart  
- **Cart** – list items, change quantity, remove, see summary  
- **Checkout** – shipping form and order summary; “Place order” clears cart and shows thank-you (no real payment)  

## Getting started

### Prerequisites

- Node.js 18+  
- npm (or yarn / pnpm)  

### Install and run

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project structure

```
src/
  components/     # Layout, product cards, 3D viewer, cart UI
  context/        # Cart state (React Context + useReducer)
  data/            # Mock products
  pages/           # Home, Products, Product detail, Cart, Checkout
  types/           # TypeScript types
```

## Adding real 3D models

Place `.glb` / `.gltf` files in `public/models/` and set `modelPath` on a product in `src/data/products.ts`, for example:

```ts
modelPath: '/models/your-model.glb'
```

Products without `modelPath` use a simple 3D box as a fallback.

## License

MIT
