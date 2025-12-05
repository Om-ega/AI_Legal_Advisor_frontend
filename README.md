# AI Legal Advisor - Frontend

React + Vite + Express frontend application for the AI Legal Advisor platform.

## 🚀 Features

- Modern React UI with Tailwind CSS
- shadcn/ui components
- Express server for API proxy
- Client-side PDF generation
- Real-time legal advice chat interface

## 📋 Prerequisites

- Node.js 18+ and npm
- Backend API running (Spring Boot)
- Python Flask API running

## 🛠️ Installation

```bash
# Install dependencies
npm install

# Copy environment file and configure
cp .env.example .env
```

## ⚙️ Configuration

Edit `.env` file with your settings:

```env
NODE_ENV=development
PORT=5000
SPRING_BOOT_URL=http://localhost:8081
FLASK_API_URL=http://localhost:5002
```

## 🏃 Running the Application

### Development Mode
```bash
npm run dev
```
The app will run on `http://localhost:5000`

### Production Mode
```bash
# Build the application
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
Frontend/
├── client/          # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── lib/
│   └── public/
├── server/          # Express backend
│   ├── index.ts
│   └── routes.ts
└── shared/          # Shared types/schemas
```

## 🔗 API Endpoints

The Express server proxies requests to:
- `/api/auth/*` → Spring Boot Backend
- `/api/legal-advice` → Spring Boot Backend
- `/api/nearby_legal_services` → Flask API

## 📦 Main Dependencies

- React 18
- Vite 5
- Express 4
- Tailwind CSS
- shadcn/ui
- html2pdf.js
- React Router DOM

## 🚢 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Docker
```bash
docker build -t legal-advisor-frontend .
docker run -p 5000:5000 legal-advisor-frontend
```

## 🔐 Environment Variables

See `.env.example` for all available configuration options.

## 📝 License

MIT

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request
