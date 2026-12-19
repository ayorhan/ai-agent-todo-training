# AI Agent To Do App

An educational full-stack task-management application for teaching university students how to develop software with an AI coding agent using Cursor.

## Learning purpose

This repository is a teaching example for working through application development with an AI coding agent. It is separate from my enterprise products and the internal workplace-agent evaluation harness.

## Technology stack

- Next.js
- TypeScript
- Tailwind CSS
- Supabase
- Cursor
- Vercel

## Local setup

1. Install dependencies:

   ```sh
   npm install
   ```

2. Create a local environment file and configure the required values:

   ```sh
   cp .env.example .env.local
   ```

3. Start the development server:

   ```sh
   npm run dev
   ```

## Quality-check commands

```sh
npm run typecheck
npm run lint
npm run build
```

## Planned teaching checkpoints

The original teaching plan names the following branches: `starter`, `checkpoint-auth`, `checkpoint-tasks`, `checkpoint-ai` and `main`.

These describe the intended learning sequence. Check the repository’s branch list for the checkpoints currently available.
