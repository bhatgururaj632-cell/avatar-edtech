# AVATAR EdTech Tutor

The project has two separate apps:

- **Backend:** `backend/` — Node.js and Express API. It serves `/api/health` and `/api/tutor/converse` on port `5001` by default.
- **Frontend:** `frontend/` — React and Vite app. It sends API requests to `VITE_API_BASE` and defaults to `http://localhost:5001`.

The backend uses AWS Bedrock when configured. It can also use an OpenAI-compatible endpoint. With no provider credentials configured, it returns a clear local fallback reply instead of failing. Voice input and playback use browser speech features; microphone access works on `localhost` and secure sites. Browser and operating-system support for each language can vary.

## Run locally

Use two PowerShell terminals.

In the first terminal, start the backend:

```powershell
cd C:\Users\Lenovo\Avatar\avatar-edtech\backend
npm install
npm run dev
```

In the second terminal, start the frontend:

```powershell
cd C:\Users\Lenovo\Avatar\avatar-edtech\frontend
npm install
npm run dev
```

Check backend health in a third terminal:

```powershell
Invoke-RestMethod http://localhost:5001/api/health
```

Copy `backend/.env.example` to `backend/.env` and configure AWS credentials or an LLM endpoint to enable AI-generated answers. AWS credentials can also come from an AWS profile, web identity, or container credentials. Do not put credentials in the frontend.

To use a different backend URL, copy `frontend/.env.example` to `frontend/.env` and set `VITE_API_BASE`.

These commands keep the development servers running while their terminals are open. For a machine restart or unattended hosting, deploy the frontend and backend to a hosting service or configure a process manager for the backend; local development servers do not run as Windows services.
