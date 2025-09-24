Backend API for a smart media management application with Tinder-like swipe functionality.

## Tech Stack
- TypeScript
- Node.js
- Express.js
- MongoDB

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Copy environment variables:
```bash
cp .env.example .env
```

3. Start development server:
```bash
npm run dev
```

4. Visit http://localhost:3000/health to verify the server is running

## Development Schedule
- Tuesdays, Thursdays, Weekends

## Planned Features
- [ ] Media upload and storage
- [ ] Swipe-based media actions (like/dislike/favorite)
- [ ] User management
- [ ] Media metadata extraction
- [ ] RESTful API endpoints

## API Endpoints (Planned)
- `GET /health` - Health check
- `GET /api/v1` - API information
- `POST /api/v1/media` - Upload media
- `GET /api/v1/media` - Get media items
- `POST /api/v1/media/:id/action` - Swipe action on media