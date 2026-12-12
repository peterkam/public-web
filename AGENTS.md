# AGENTS.md

## Project overview

This repo is a personal homepage with three deployed parts:

- Angular 22 frontend in `src/`
- TypeScript Azure Functions API in `api/`
- Azure Static Web App infrastructure in `infra/main.bicep`

The live app shape is:

- `/` → home page from `src/app/home.ts`
- `/resume` → résumé page from `src/app/resume.ts`
- `/api/health` → Azure Function from `api/src/health.ts`

## Local development

Use Node 24.15+ for the Angular app.

```sh
npm ci
npm start
```

This serves the frontend on `http://localhost:4200` and proxies `/api/**` through `proxy.conf.json` to `http://localhost:7071`.

For the API, use Azure Functions Core Tools v4 in a second terminal:

```sh
cd api
npm ci
cp local.settings.example.json local.settings.json
npm start
```

The API currently uses only HTTP bindings. Do not introduce storage assumptions into local setup unless you also add the required bindings and emulator/configuration.

## Frontend conventions

- The Angular app uses standalone components, not NgModules. See `src/main.ts`, `src/app/app.ts`, and `src/app/app.routes.ts`.
- Routes are lazy loaded with `loadComponent(...)`. Keep new top-level pages consistent with the existing route table in `src/app/app.routes.ts`.
- Components currently use `ChangeDetectionStrategy.OnPush` and Angular signals where local state is needed. Examples: `src/app/app.ts` and `src/app/resume.ts`.
- Styling is SCSS plus Bootstrap and Bootstrap Icons configured in `angular.json`.
- Personal content lives in `src/app/profile.ts`. Update that file for biography, portrait, email, résumé summary, experience, education, and skills instead of hardcoding profile content into components.
- Empty résumé arrays are intentional and render explicit placeholder states in `src/app/resume.ts`.

## API conventions

- The API uses the file-based Azure Functions Node programming model for Static Web App compatibility.
- Each function should follow the existing `health` pattern:
  - binding metadata in `api/<function-name>/function.json`
  - handler source in `api/src/<function-name>.ts`
  - compiled output referenced via `scriptFile` such as `../dist/health.js`
- Keep managed SWA functions HTTP-only unless the change explicitly includes the additional Azure resources and local-dev setup required for other bindings.
- `api/host.json` keeps the route prefix as `api`, so `route: "health"` becomes `/api/health`.
- Do not put secrets in Angular code. Server-side values belong in Static Web App API application settings.

## Testing and verification

Run the same checks used by the repo documentation and deployment pipeline:

```sh
npm run check
npm --prefix api ci
npm --prefix api test
az bicep build --file infra/main.bicep --outfile /tmp/peterkam-web.json
```

Notes:

- `npm run check` performs the production Angular build.
- API tests use Node's built-in test runner in `api/test/*.test.cjs` and depend on `npm run build` producing `api/dist/*.js` first.
- The frontend production output is `dist/peterkam-web/browser`.

## Deployment and infrastructure

- `infra/main.bicep` provisions a **Free** Azure Static Web App in `westeurope`.
- `public/staticwebapp.config.json` is part of the deployed frontend and must keep SPA fallback behavior working for direct refreshes of `/resume` while excluding `/api/*` and static asset paths.
- The managed API runtime is pinned to Node 22 in `public/staticwebapp.config.json` even though the Angular build uses Node 24.
- GitHub Actions uses separate workflows:
  - `.github/workflows/build.yml` for build and test verification on pushes and pull requests
  - `.github/workflows/infra.yml` for manual Bicep validation / what-if / provisioning
  - `.github/workflows/deploy.yml` for manual Angular, API, and Static Web App deployment
- The deployment workflow expects a GitHub Actions secret named `SWA_DEPLOYMENT_TOKEN`. The infrastructure workflow expects `AZURE_CLIENT_ID`, `AZURE_TENANT_ID`, and `AZURE_SUBSCRIPTION_ID`. Never commit these values or emit them in logs.

## Repository-specific gotchas

- The GitHub Actions workflows and Bicep `buildProperties` assume this project is the repository root. If the repo layout changes and the app moves into a subfolder, update `infra/main.bicep` and the workflow paths together.
- `angular.json` schematics set `skipTests: true` for generated Angular artifacts. Do not assume component/unit spec files exist or should be updated unless the change explicitly adds them.
- The static app is intentionally simple: no database, no monitoring resource, no separate storage account, and no paid hosting resources are provisioned by default.
