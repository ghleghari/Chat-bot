# Pitch Craft

React + Vite project scaffold for Pitch Craft (Supabase auth + OpenAI integration).

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in project root (see `.env.example`) and add your keys:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_OPENAI_API_KEY=your_openai_api_key
```

3. Run development server:
```bash
npm run dev
```

Notes:
- For production, avoid calling OpenAI from browser. Use a server or edge function to keep the API key secret.
- Supabase anon key is intended for client-side usage but keep it private in public repos.
