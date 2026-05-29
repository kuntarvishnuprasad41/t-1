# Vite + React + Firebase App

A modern Vite-based React application configured to connect to Firebase with environment variable support.

## Project Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure Firebase:**
   - Copy `.env.example` to `.env`
   - Update the `.env` file with your Firebase project credentials
   - You can get these values from your [Firebase Console](https://console.firebase.google.com/)

   ```
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

## Development

### Start the dev server:
```bash
npm run dev
```

The app will be available at `http://localhost:5174` (or another port if 5174 is in use).

### Build for production:
```bash
npm run build
```

### Preview production build:
```bash
npm run preview
```

## Firebase Configuration

The Firebase configuration is set up in `src/firebase.js`. This file:
- Initializes Firebase with environment variables
- Exports `auth`, `db`, and the Firebase `app` instance
- Supports Authentication and Firestore

### Using Firebase in Components

```javascript
import { auth, db } from '../firebase'
import { collection, getDocs } from 'firebase/firestore'

// Use auth and db in your components
```

## Testing Firebase Connection

A Firebase connection test component is available on the home page (`src/components/FirebaseConnection.jsx`). This component:
- Tests Firebase initialization
- Displays Firebase configuration details
- Shows connection status for Auth and Firestore
- Displays loaded environment variables

## Environment Variables

All environment variables must start with `VITE_` to be exposed to the client. These are automatically loaded from your `.env` file and can be accessed via `import.meta.env`.

Example:
```javascript
const apiKey = import.meta.env.VITE_FIREBASE_API_KEY
```

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── FirebaseConnection.jsx    # Firebase connection test
│   │   └── FirebaseConnection.css    # Styling for test component
│   ├── firebase.js                   # Firebase configuration
│   ├── App.jsx                       # Main app component
│   ├── main.jsx                      # App entry point
│   └── App.css                       # App styles
├── .env                              # Environment variables (local)
├── .env.example                      # Example environment variables
├── vite.config.js                    # Vite configuration
└── package.json                      # Project dependencies
```

## Notes

- The `.env` file is included in `.gitignore` to prevent sensitive information from being committed
- The dummy keys in `.env` are for development/testing only
- Replace them with your actual Firebase credentials for production
- Never commit `.env` files with real credentials to version control
