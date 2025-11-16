# EnchantQuest

A magical 3D adventure game built with React, Three.js, and Express.

## Features

- Immersive 3D world exploration
- Quest system with NPCs
- Collectibles and secret zones
- Dynamic lighting and sound effects
- Save/load game progress
- Responsive UI with Tailwind CSS

## Tech Stack

- **Frontend**: React, Three.js, Vite, Tailwind CSS
- **Backend**: Express.js, Node.js
- **Database**: Drizzle ORM with Neon
- **Audio**: Web Audio API
- **Shaders**: GLSL support

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up the database (if using Neon):
   ```bash
   npm run db:push
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser to `http://localhost:3000`

## Build

To build for production:
```bash
npm run build
```

To start the production server:
```bash
npm start
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run check` - Type check with TypeScript
- `npm run db:push` - Push database schema

## Project Structure

- `client/` - Frontend React application
- `server/` - Backend Express server
- `shared/` - Shared types and schemas
- `public/` - Static assets

## Contributing

Feel free to contribute to the project by opening issues or pull requests.