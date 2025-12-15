# Smart Recipe Explorer

## How to Run Backend

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file with:
```env
MONGO_URI=mongodb://localhost:27017/recipe-explorer
GROQ_API_KEY=your_groq_api_key_here
PORT=5000
```

4. Start the server:
```bash
npm run dev
```

Backend runs on `http://localhost:5000`

## How to Run Frontend

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

Frontend runs on `http://localhost:5173`

## Setup for AI API Integration

1. Sign up at [https://console.groq.com/](https://console.groq.com/)
2. Generate an API key from the console
3. Add the key to `backend/.env`:
```env
GROQ_API_KEY=gsk_your_actual_api_key_here
```

The app uses Groq's LLaMA 3.3 70B model for:
- Explaining recipe instructions in simple terms
- Suggesting recipes based on available ingredients

## Explanation of Thought Process

**Architecture:** Separated backend and frontend for independent development and deployment. Backend follows MVC pattern (Models, Controllers, Routes) for organized, maintainable code.

**Technology Choices:**
- **MongoDB:** Flexible document structure suits recipe data with varying fields
- **Groq AI:** Fast inference, free tier, powerful LLaMA models - cost-effective for this project
- **React + Vite:** Fast development with HMR, better than Create React App
- **Tailwind CSS:** Rapid UI development with utility classes

**Development Approach:**
1. Database first - defined schema and seeded data
2. API development - built endpoints and tested them
3. Frontend components - created reusable UI pieces
4. Integration - connected everything and fixed issues

**Key Decisions:**
- RESTful API for predictable structure
- Both frontend and backend filtering for performance
- Environment variables for security
- Comprehensive error handling for better debugging
