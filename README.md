# Avatar EdTech Tutor

Avatar is a React and Express study app. Use Guided Explain to learn a concept, Teach-Back to practise explaining it, or Active Quiz to test recall. Use the language menu and browser voice on a supported browser; microphone access needs HTTPS or localhost.

## Try it locally

Use Node.js 24. In two terminals at the repository root:

```sh
npm --prefix backend ci
npm --prefix backend run dev
```

```sh
npm --prefix frontend ci
npm --prefix frontend run dev
```

Open the URL printed by Vite. Its dev server proxies the tutor API to port 5001. Try the **Deadlocks & Prevention** or **Ohm’s Law** starter. Without a configured AI provider, Avatar offers built-in English examples and an Ohm’s law quiz; it does not generate arbitrary answers or grade teach-backs. Notes and other response languages require an AI provider.

## Run the production build

```sh
npm --prefix frontend run build
npm --prefix backend start
```

Express serves the built frontend and API on the same port (5001 by default). The root Dockerfile supports the same setup. On a host that assigns a port, Express uses `PORT`. Use `/api/health` for health checks. A separate frontend host can still set `VITE_API_BASE` at build time.

To turn on generated answers, use the variables from `backend/.env.example` with a supported AWS Bedrock model or an OpenAI-compatible endpoint. Set secrets only on the backend; do not put them in the repo or frontend. Before exposing a credential-backed API publicly, configure the host's access and usage controls.
