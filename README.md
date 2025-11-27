# Cursor Agent Playground

Monorepo containing multiple deployable mini projects based on the dependency library brainstorm.

## Projects

### 1. Dependency Demo (`/projects/dependency-demo`)
Observable-based dependency injection demo similar to a network monitor. Demonstrates:
- Dependency injection with observable support
- RxJS integration for reactive dependencies
- Real-time status monitoring

### 2. MIRACLE Demo (`/projects/miracle-demo`)
Media Induction and Recognition, Absolutely Comprehensive Link Embedding. Demonstrates:
- Media content recognition from URLs or screenshots
- Cross-platform link discovery
- Zod-based runtime validation (0-trust system)

### 3. Content Publisher (`/projects/content-publisher`)
Multi-platform content publishing system. Demonstrates:
- Content type classification
- Platform compatibility mapping
- Multi-platform publishing workflow

### 4. LLM Agent Interface (`/projects/llm-agent-interface`)
Interface for interacting with multiple AI coding agents. Demonstrates:
- Multi-agent support (Claude Code, Cursor CLI, Gemini CLI, OpenAI Codex)
- Conversation management
- Agent selection and interaction

## Development

Each project is independently deployable to Netlify. To run locally:

```bash
# Install dependencies for all projects
npm install

# Run a specific project
npm run dev:dependency-demo
npm run dev:miracle
npm run dev:content-publisher
npm run dev:llm-agent
```

## Deployment

Each project has its own `netlify.toml` configuration file. Deploy individually to Netlify:

1. Connect each project directory to Netlify
2. Set the build command: `npm install && npm run build`
3. Set the publish directory: `dist`
4. Configure base path in `vite.config.ts` for proper routing

## Notes

See `/notes/dependency-library-brainstorm-2024.md` for the original voice transcription and full brainstorming session.
