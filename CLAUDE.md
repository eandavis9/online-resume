# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start development server
npm run build        # Production build
npm run lint         # Run ESLint (flat config, ESLint 9+)
npm run type-check   # TypeScript check without emit
```

No test framework is configured.

## Architecture

Clean architecture with Inversify DI, organized into four layers:

```
domain/              → TS interfaces only (entities + repository/service contracts)
services/            → @injectable service implementations (thin wrappers around repos)
infrastructure/      → Concrete implementations (static data, Supabase)
app/                 → Next.js App Router (layout, page, components)
```

### Dependency Injection

Uses **Inversify** with decorator-based wiring. Key files:

- `infrastructure/ioc/types.ts` — `CONTAINER_IDENTIFIER` symbols for all bindings
- `infrastructure/ioc/container.ts` — Binds all repositories and services (singletons); currently wired to static implementations
- `services/factory.ts` — Legacy `createServices()` wrapper around the container (prefer resolving from `container` directly as `page.tsx` does)

All service classes must be decorated with `@injectable()` and use `@inject(CONTAINER_IDENTIFIER.X)` for constructor injection. `reflect-metadata` is imported at the container level — do not import it elsewhere.

`tsconfig.json` has `experimentalDecorators` and `emitDecoratorMetadata` enabled (required by Inversify).

### Data Flow

`app/page.tsx` (async Server Component) resolves services directly from the Inversify container and fetches all data concurrently via `Promise.all`. Section components are purely presentational — they receive typed props, no data fetching.

### Static vs. Supabase

Static repositories (`infrastructure/static/repositories/`) read from `app/constants/resume.ts` and are the **currently active** implementations. Supabase repositories exist in `infrastructure/supabase/repositories/` but are not wired in the container. To switch, rebind in `container.ts`.

Supabase client (`infrastructure/supabase/client.ts`) throws a descriptive error at runtime if `NEXT_PUBLIC_SUPABASE_URL` or `NEXT_PUBLIC_SUPABASE_ANON_KEY` are missing from `.env.local`.

### Adding a New Data Domain

1. Add entity interface in `domain/entities/`
2. Add repository interface in `domain/repositories/`
3. Add service interface in `domain/services/`
4. Implement static repo in `infrastructure/static/repositories/`
5. Implement service class with `@injectable()` + `@inject()` in `services/`
6. Add symbols to `infrastructure/ioc/types.ts`
7. Bind in `infrastructure/ioc/container.ts`
8. Resolve in `app/page.tsx` and pass to a new section component
